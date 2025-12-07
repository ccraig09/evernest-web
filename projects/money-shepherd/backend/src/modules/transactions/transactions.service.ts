import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateTransactionDto } from './dto/create-transaction.dto';
import { UpdateTransactionDto } from './dto/update-transaction.dto';
import { TransactionQueryDto } from './dto/transaction-query.dto';
import { CreateSplitDto } from './dto/create-split.dto';

@Injectable()
export class TransactionsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(householdId: string | null, query: TransactionQueryDto) {
    if (!householdId) {
      throw new ForbiddenException('User must belong to a household');
    }

    const {
      accountId,
      category,
      startDate,
      endDate,
      search,
      isReviewed,
      page = 1,
      limit = 50,
    } = query;

    const where = {
      householdId,
      ...(accountId && { accountId }),
      ...(category && { category }),
      ...(isReviewed !== undefined && { isReviewed }),
      ...(startDate || endDate
        ? {
            transactionDate: {
              ...(startDate && { gte: new Date(startDate) }),
              ...(endDate && { lte: new Date(endDate) }),
            },
          }
        : {}),
      ...(search && {
        OR: [
          { originalDescription: { contains: search, mode: 'insensitive' as const } },
          { normalizedMerchantName: { contains: search, mode: 'insensitive' as const } },
          { notes: { contains: search, mode: 'insensitive' as const } },
        ],
      }),
    };

    const [transactions, total] = await Promise.all([
      this.prisma.transaction.findMany({
        where,
        include: {
          account: {
            select: {
              id: true,
              name: true,
              type: true,
            },
          },
          envelope: {
            select: {
              id: true,
              name: true,
              emoji: true,
            },
          },
          splits: {
            include: {
              envelope: {
                select: {
                  id: true,
                  name: true,
                  emoji: true,
                },
              },
            },
          },
        },
        orderBy: { transactionDate: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.prisma.transaction.count({ where }),
    ]);

    return {
      data: transactions.map((tx) => ({
        id: tx.id,
        transactionDate: tx.transactionDate,
        postedAt: tx.postedAt,
        amount: tx.amount.toNumber(),
        currency: tx.currency,
        originalDescription: tx.originalDescription,
        normalizedMerchantName: tx.normalizedMerchantName,
        category: tx.category,
        status: tx.status,
        source: tx.source,
        isReviewed: tx.isReviewed,
        notes: tx.notes,
        account: tx.account,
        envelope: tx.envelope,
        splits: tx.splits.map((s) => ({
          id: s.id,
          allocatedAmount: s.allocatedAmount.toNumber(),
          envelope: s.envelope,
        })),
      })),
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(id: string, householdId: string | null) {
    if (!householdId) {
      throw new ForbiddenException('User must belong to a household');
    }

    const transaction = await this.prisma.transaction.findFirst({
      where: { id, householdId },
      include: {
        account: {
          select: {
            id: true,
            name: true,
            type: true,
            institutionName: true,
          },
        },
        envelope: {
          select: {
            id: true,
            name: true,
            emoji: true,
            group: true,
          },
        },
        splits: {
          include: {
            envelope: {
              select: {
                id: true,
                name: true,
                emoji: true,
                group: true,
              },
            },
            allocatedToUser: {
              select: {
                id: true,
                displayName: true,
              },
            },
          },
        },
        createdByUser: {
          select: {
            id: true,
            displayName: true,
          },
        },
      },
    });

    if (!transaction) {
      throw new NotFoundException('Transaction not found');
    }

    return {
      id: transaction.id,
      transactionDate: transaction.transactionDate,
      postedAt: transaction.postedAt,
      amount: transaction.amount.toNumber(),
      currency: transaction.currency,
      originalDescription: transaction.originalDescription,
      normalizedMerchantName: transaction.normalizedMerchantName,
      category: transaction.category,
      status: transaction.status,
      source: transaction.source,
      isReviewed: transaction.isReviewed,
      notes: transaction.notes,
      account: transaction.account,
      envelope: transaction.envelope,
      splits: transaction.splits.map((s) => ({
        id: s.id,
        allocatedAmount: s.allocatedAmount.toNumber(),
        envelope: s.envelope,
        allocatedToUser: s.allocatedToUser,
      })),
      createdByUser: transaction.createdByUser,
      createdAt: transaction.createdAt,
      updatedAt: transaction.updatedAt,
    };
  }

  async create(
    householdId: string | null,
    userId: string,
    createTransactionDto: CreateTransactionDto,
  ) {
    if (!householdId) {
      throw new ForbiddenException('User must belong to a household');
    }

    const transaction = await this.prisma.transaction.create({
      data: {
        householdId,
        createdByUserId: userId,
        ...createTransactionDto,
        source: 'MANUAL',
        isReviewed: true,
      },
      include: {
        account: {
          select: {
            id: true,
            name: true,
            type: true,
          },
        },
        envelope: {
          select: {
            id: true,
            name: true,
            emoji: true,
          },
        },
      },
    });

    return {
      id: transaction.id,
      transactionDate: transaction.transactionDate,
      amount: transaction.amount.toNumber(),
      currency: transaction.currency,
      originalDescription: transaction.originalDescription,
      normalizedMerchantName: transaction.normalizedMerchantName,
      category: transaction.category,
      status: transaction.status,
      source: transaction.source,
      isReviewed: transaction.isReviewed,
      account: transaction.account,
      envelope: transaction.envelope,
      createdAt: transaction.createdAt,
    };
  }

  async update(
    id: string,
    householdId: string | null,
    updateTransactionDto: UpdateTransactionDto,
  ) {
    if (!householdId) {
      throw new ForbiddenException('User must belong to a household');
    }

    const transaction = await this.prisma.transaction.findFirst({
      where: { id, householdId },
    });

    if (!transaction) {
      throw new NotFoundException('Transaction not found');
    }

    const updatedTransaction = await this.prisma.transaction.update({
      where: { id },
      data: updateTransactionDto,
      include: {
        account: {
          select: {
            id: true,
            name: true,
            type: true,
          },
        },
        envelope: {
          select: {
            id: true,
            name: true,
            emoji: true,
          },
        },
      },
    });

    return {
      id: updatedTransaction.id,
      transactionDate: updatedTransaction.transactionDate,
      amount: updatedTransaction.amount.toNumber(),
      category: updatedTransaction.category,
      isReviewed: updatedTransaction.isReviewed,
      notes: updatedTransaction.notes,
      account: updatedTransaction.account,
      envelope: updatedTransaction.envelope,
      updatedAt: updatedTransaction.updatedAt,
    };
  }

  async createSplits(
    transactionId: string,
    householdId: string | null,
    createSplitDto: CreateSplitDto,
  ) {
    if (!householdId) {
      throw new ForbiddenException('User must belong to a household');
    }

    const transaction = await this.prisma.transaction.findFirst({
      where: { id: transactionId, householdId },
    });

    if (!transaction) {
      throw new NotFoundException('Transaction not found');
    }

    // Delete existing splits
    await this.prisma.splitTransaction.deleteMany({
      where: { transactionId },
    });

    // Clear the direct envelope assignment
    await this.prisma.transaction.update({
      where: { id: transactionId },
      data: { envelopeId: null },
    });

    // Create new splits
    const splits = await this.prisma.splitTransaction.createMany({
      data: createSplitDto.splits.map((split) => ({
        transactionId,
        envelopeId: split.envelopeId,
        allocatedAmount: split.allocatedAmount,
        allocatedToUserId: split.allocatedToUserId,
      })),
    });

    return {
      message: 'Splits created successfully',
      count: splits.count,
    };
  }

  async markReviewed(id: string, householdId: string | null) {
    if (!householdId) {
      throw new ForbiddenException('User must belong to a household');
    }

    const transaction = await this.prisma.transaction.findFirst({
      where: { id, householdId },
    });

    if (!transaction) {
      throw new NotFoundException('Transaction not found');
    }

    await this.prisma.transaction.update({
      where: { id },
      data: { isReviewed: true },
    });

    return { message: 'Transaction marked as reviewed' };
  }
}

