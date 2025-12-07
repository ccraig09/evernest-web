import {
  Injectable,
  UnauthorizedException,
  ConflictException,
  Logger,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../../prisma/prisma.service';
import { SignupDto } from './dto/signup.dto';
import { LoginDto } from './dto/login.dto';
import { JwtPayload } from '../../common/decorators/current-user.decorator';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async signup(signupDto: SignupDto) {
    const { email, password, firstName, lastName } = signupDto;

    // Check if user already exists
    const existingUser = await this.prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      throw new ConflictException('User with this email already exists');
    }

    // Hash password
    const passwordHash = await bcrypt.hash(password, 12);

    // Create user with default household in a transaction
    const result = await this.prisma.$transaction(async (tx) => {
      // Create the user
      const user = await tx.user.create({
        data: {
          email,
          passwordHash,
          firstName,
          lastName,
          displayName: `${firstName} ${lastName}`.trim(),
          authProvider: 'LOCAL',
        },
      });

      // Create a default household for the user
      const household = await tx.household.create({
        data: {
          name: `${firstName}'s Household`,
          mode: 'SOLO',
          members: {
            create: {
              userId: user.id,
              role: 'OWNER',
            },
          },
        },
      });

      // Create default envelopes for the household
      await tx.envelope.createMany({
        data: [
          { householdId: household.id, name: 'Rent/Mortgage', emoji: '🏠', group: 'ESSENTIALS', targetAmount: 0, period: 'MONTHLY', priority: 1 },
          { householdId: household.id, name: 'Utilities', emoji: '⚡', group: 'ESSENTIALS', targetAmount: 0, period: 'MONTHLY', priority: 2 },
          { householdId: household.id, name: 'Groceries', emoji: '🛒', group: 'ESSENTIALS', targetAmount: 0, period: 'MONTHLY', priority: 3 },
          { householdId: household.id, name: 'Gas', emoji: '⛽', group: 'ESSENTIALS', targetAmount: 0, period: 'MONTHLY', priority: 4 },
          { householdId: household.id, name: 'Credit Cards', emoji: '💳', group: 'DEBT_FREEDOM', targetAmount: 0, period: 'MONTHLY', priority: 5 },
          { householdId: household.id, name: 'Tithe & Giving', emoji: '🙏', group: 'GENEROSITY', targetAmount: 0, period: 'MONTHLY', priority: 6 },
          { householdId: household.id, name: 'Emergency Fund', emoji: '🛡️', group: 'GOALS', targetAmount: 0, period: 'MONTHLY', priority: 7 },
        ],
      });

      // Create a free subscription for the household
      const freeTier = await tx.pricingTier.findFirst({
        where: { code: 'FREE' },
      });

      if (freeTier) {
        await tx.subscription.create({
          data: {
            householdId: household.id,
            pricingTierId: freeTier.id,
            status: 'ACTIVE',
            billingProvider: 'NONE',
            currentPeriodStart: new Date(),
            currentPeriodEnd: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000), // 1 year
          },
        });
      }

      return { user, household };
    });

    // Generate tokens
    const tokens = await this.generateTokens({
      sub: result.user.id,
      email: result.user.email,
      householdId: result.household.id,
    });

    // Store refresh token hash
    await this.updateRefreshToken(result.user.id, tokens.refreshToken);

    this.logger.log(`New user signed up: ${email}`);

    return {
      user: {
        id: result.user.id,
        email: result.user.email,
        firstName: result.user.firstName,
        lastName: result.user.lastName,
        displayName: result.user.displayName,
      },
      household: {
        id: result.household.id,
        name: result.household.name,
        mode: result.household.mode,
      },
      ...tokens,
    };
  }

  async login(loginDto: LoginDto) {
    const { email, password } = loginDto;

    const user = await this.prisma.user.findUnique({
      where: { email },
      include: {
        householdMembers: {
          include: {
            household: true,
          },
          take: 1,
        },
      },
    });

    if (!user || !user.passwordHash) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const householdId = user.householdMembers[0]?.household?.id ?? null;

    const tokens = await this.generateTokens({
      sub: user.id,
      email: user.email,
      householdId,
    });

    await this.updateRefreshToken(user.id, tokens.refreshToken);

    this.logger.log(`User logged in: ${email}`);

    return {
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        displayName: user.displayName,
      },
      household: user.householdMembers[0]?.household
        ? {
            id: user.householdMembers[0].household.id,
            name: user.householdMembers[0].household.name,
            mode: user.householdMembers[0].household.mode,
          }
        : null,
      ...tokens,
    };
  }

  async getMe(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: {
        householdMembers: {
          include: {
            household: true,
          },
        },
      },
    });

    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    return {
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      displayName: user.displayName,
      avatarUrl: user.avatarUrl,
      spiritualPreferences: user.spiritualPreferences,
      households: user.householdMembers.map((hm) => ({
        id: hm.household.id,
        name: hm.household.name,
        mode: hm.household.mode,
        role: hm.role,
      })),
    };
  }

  async refreshTokens(userId: string, refreshToken: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: {
        householdMembers: {
          include: { household: true },
          take: 1,
        },
      },
    });

    if (!user || !user.refreshTokenHash) {
      throw new UnauthorizedException('Access denied');
    }

    const isRefreshTokenValid = await bcrypt.compare(
      refreshToken,
      user.refreshTokenHash,
    );

    if (!isRefreshTokenValid) {
      throw new UnauthorizedException('Access denied');
    }

    const householdId = user.householdMembers[0]?.household?.id ?? null;

    const tokens = await this.generateTokens({
      sub: user.id,
      email: user.email,
      householdId,
    });

    await this.updateRefreshToken(user.id, tokens.refreshToken);

    return tokens;
  }

  async logout(userId: string) {
    await this.prisma.user.update({
      where: { id: userId },
      data: { refreshTokenHash: null },
    });

    return { message: 'Logged out successfully' };
  }

  private async generateTokens(payload: JwtPayload) {
    const [accessToken, refreshToken] = await Promise.all([
      this.jwtService.signAsync(payload),
      this.jwtService.signAsync(payload, {
        secret: this.configService.get<string>('JWT_REFRESH_SECRET'),
        expiresIn: this.configService.get<string>('JWT_REFRESH_EXPIRES_IN') || '7d',
      }),
    ]);

    return {
      accessToken,
      refreshToken,
    };
  }

  private async updateRefreshToken(userId: string, refreshToken: string) {
    const refreshTokenHash = await bcrypt.hash(refreshToken, 12);
    await this.prisma.user.update({
      where: { id: userId },
      data: { refreshTokenHash },
    });
  }
}

