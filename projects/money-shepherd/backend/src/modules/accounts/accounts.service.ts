import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateAccountDto } from './dto/create-account.dto';
import { UpdateAccountDto } from './dto/update-account.dto';

@Injectable()
export class AccountsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(householdId: string | null) {
    if (!householdId) {
      throw new ForbiddenException('User must belong to a household');
    }

    const accounts = await this.prisma.account.findMany({
      where: {
        householdId,
        archivedAt: null,
      },
      orderBy: [{ type: 'asc' }, { name: 'asc' }],
    });

    return accounts.map((account) => ({
      id: account.id,
      type: account.type,
      name: account.name,
      institutionName: account.institutionName,
      last4: account.last4,
      currency: account.currency,
      currentBalance: account.currentBalance?.toNumber() ?? 0,
      availableBalance: account.availableBalance?.toNumber() ?? 0,
      isLinked: account.isLinked,
      createdAt: account.createdAt,
      updatedAt: account.updatedAt,
    }));
  }

  async findOne(id: string, householdId: string | null) {
    if (!householdId) {
      throw new ForbiddenException('User must belong to a household');
    }

    const account = await this.prisma.account.findFirst({
      where: {
        id,
        householdId,
        archivedAt: null,
      },
    });

    if (!account) {
      throw new NotFoundException('Account not found');
    }

    return {
      id: account.id,
      type: account.type,
      name: account.name,
      institutionName: account.institutionName,
      last4: account.last4,
      currency: account.currency,
      currentBalance: account.currentBalance?.toNumber() ?? 0,
      availableBalance: account.availableBalance?.toNumber() ?? 0,
      isLinked: account.isLinked,
      plaidItemId: account.plaidItemId,
      createdAt: account.createdAt,
      updatedAt: account.updatedAt,
    };
  }

  async create(householdId: string | null, createAccountDto: CreateAccountDto) {
    if (!householdId) {
      throw new ForbiddenException('User must belong to a household');
    }

    const account = await this.prisma.account.create({
      data: {
        householdId,
        ...createAccountDto,
        isLinked: false,
      },
    });

    return {
      id: account.id,
      type: account.type,
      name: account.name,
      institutionName: account.institutionName,
      last4: account.last4,
      currency: account.currency,
      currentBalance: account.currentBalance?.toNumber() ?? 0,
      availableBalance: account.availableBalance?.toNumber() ?? 0,
      isLinked: account.isLinked,
      createdAt: account.createdAt,
    };
  }

  async update(
    id: string,
    householdId: string | null,
    updateAccountDto: UpdateAccountDto,
  ) {
    if (!householdId) {
      throw new ForbiddenException('User must belong to a household');
    }

    const account = await this.prisma.account.findFirst({
      where: {
        id,
        householdId,
        archivedAt: null,
      },
    });

    if (!account) {
      throw new NotFoundException('Account not found');
    }

    const updatedAccount = await this.prisma.account.update({
      where: { id },
      data: updateAccountDto,
    });

    return {
      id: updatedAccount.id,
      type: updatedAccount.type,
      name: updatedAccount.name,
      institutionName: updatedAccount.institutionName,
      last4: updatedAccount.last4,
      currency: updatedAccount.currency,
      currentBalance: updatedAccount.currentBalance?.toNumber() ?? 0,
      availableBalance: updatedAccount.availableBalance?.toNumber() ?? 0,
      isLinked: updatedAccount.isLinked,
      updatedAt: updatedAccount.updatedAt,
    };
  }

  async remove(id: string, householdId: string | null) {
    if (!householdId) {
      throw new ForbiddenException('User must belong to a household');
    }

    const account = await this.prisma.account.findFirst({
      where: {
        id,
        householdId,
        archivedAt: null,
      },
    });

    if (!account) {
      throw new NotFoundException('Account not found');
    }

    // Soft delete by setting archivedAt
    await this.prisma.account.update({
      where: { id },
      data: { archivedAt: new Date() },
    });

    return { message: 'Account archived successfully' };
  }
}

