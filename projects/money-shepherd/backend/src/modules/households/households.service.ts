import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { UpdateHouseholdDto } from './dto/update-household.dto';

@Injectable()
export class HouseholdsService {
  constructor(private readonly prisma: PrismaService) {}

  async getCurrentHousehold(userId: string) {
    const membership = await this.prisma.householdMember.findFirst({
      where: { userId },
      include: {
        household: {
          include: {
            members: {
              include: {
                user: {
                  select: {
                    id: true,
                    email: true,
                    firstName: true,
                    lastName: true,
                    displayName: true,
                    avatarUrl: true,
                  },
                },
              },
            },
            subscription: {
              include: {
                pricingTier: true,
              },
            },
          },
        },
      },
    });

    if (!membership) {
      throw new NotFoundException('No household found for this user');
    }

    const { household } = membership;

    return {
      id: household.id,
      name: household.name,
      mode: household.mode,
      members: household.members.map((m) => ({
        id: m.user.id,
        email: m.user.email,
        firstName: m.user.firstName,
        lastName: m.user.lastName,
        displayName: m.user.displayName,
        avatarUrl: m.user.avatarUrl,
        role: m.role,
      })),
      subscription: household.subscription
        ? {
            status: household.subscription.status,
            tier: household.subscription.pricingTier?.name,
            currentPeriodEnd: household.subscription.currentPeriodEnd,
          }
        : null,
      createdAt: household.createdAt,
      updatedAt: household.updatedAt,
    };
  }

  async updateHousehold(userId: string, updateHouseholdDto: UpdateHouseholdDto) {
    const membership = await this.prisma.householdMember.findFirst({
      where: { userId },
      include: { household: true },
    });

    if (!membership) {
      throw new NotFoundException('No household found for this user');
    }

    if (membership.role !== 'OWNER') {
      throw new ForbiddenException('Only the household owner can update settings');
    }

    const updatedHousehold = await this.prisma.household.update({
      where: { id: membership.householdId },
      data: updateHouseholdDto,
    });

    return {
      id: updatedHousehold.id,
      name: updatedHousehold.name,
      mode: updatedHousehold.mode,
      updatedAt: updatedHousehold.updatedAt,
    };
  }

  async getHouseholdMembers(userId: string) {
    const membership = await this.prisma.householdMember.findFirst({
      where: { userId },
    });

    if (!membership) {
      throw new NotFoundException('No household found for this user');
    }

    const members = await this.prisma.householdMember.findMany({
      where: { householdId: membership.householdId },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
            displayName: true,
            avatarUrl: true,
          },
        },
      },
    });

    return members.map((m) => ({
      id: m.user.id,
      email: m.user.email,
      firstName: m.user.firstName,
      lastName: m.user.lastName,
      displayName: m.user.displayName,
      avatarUrl: m.user.avatarUrl,
      role: m.role,
      joinedAt: m.createdAt,
    }));
  }

  async findHouseholdById(householdId: string) {
    return this.prisma.household.findUnique({
      where: { id: householdId },
    });
  }
}

