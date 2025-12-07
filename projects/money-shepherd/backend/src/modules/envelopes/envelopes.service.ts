import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateEnvelopeDto } from './dto/create-envelope.dto';
import { UpdateEnvelopeDto } from './dto/update-envelope.dto';
import { AssignFundsDto } from './dto/assign-funds.dto';
import { ReallocateFundsDto } from './dto/reallocate-funds.dto';

@Injectable()
export class EnvelopesService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(householdId: string | null) {
    if (!householdId) {
      throw new ForbiddenException('User must belong to a household');
    }

    const envelopes = await this.prisma.envelope.findMany({
      where: {
        householdId,
        archivedAt: null,
      },
      orderBy: [{ group: 'asc' }, { priority: 'asc' }, { name: 'asc' }],
    });

    // Calculate spent amounts for each envelope from transactions
    const envelopeIds = envelopes.map((e) => e.id);

    // Get current month's date range
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);

    // Get direct envelope spending
    const directSpending = await this.prisma.transaction.groupBy({
      by: ['envelopeId'],
      where: {
        householdId,
        envelopeId: { in: envelopeIds },
        transactionDate: {
          gte: startOfMonth,
          lte: endOfMonth,
        },
        amount: { lt: 0 }, // Only expenses (negative amounts)
      },
      _sum: {
        amount: true,
      },
    });

    // Get split spending
    const splitSpending = await this.prisma.splitTransaction.groupBy({
      by: ['envelopeId'],
      where: {
        envelopeId: { in: envelopeIds },
        transaction: {
          householdId,
          transactionDate: {
            gte: startOfMonth,
            lte: endOfMonth,
          },
        },
      },
      _sum: {
        allocatedAmount: true,
      },
    });

    // Build spending map
    const spendingMap = new Map<string, number>();
    directSpending.forEach((d) => {
      if (d.envelopeId) {
        spendingMap.set(
          d.envelopeId,
          Math.abs(d._sum.amount?.toNumber() ?? 0),
        );
      }
    });
    splitSpending.forEach((s) => {
      const current = spendingMap.get(s.envelopeId) ?? 0;
      spendingMap.set(
        s.envelopeId,
        current + Math.abs(s._sum.allocatedAmount?.toNumber() ?? 0),
      );
    });

    return envelopes.map((envelope) => {
      const target = envelope.targetAmount.toNumber();
      const spent = spendingMap.get(envelope.id) ?? 0;
      const remaining = target - spent;
      const percentUsed = target > 0 ? (spent / target) * 100 : 0;

      return {
        id: envelope.id,
        name: envelope.name,
        emoji: envelope.emoji,
        group: envelope.group,
        targetAmount: target,
        spent,
        remaining,
        percentUsed: Math.min(percentUsed, 100),
        period: envelope.period,
        isPrivate: envelope.isPrivate,
        ownerUserId: envelope.ownerUserId,
        priority: envelope.priority,
      };
    });
  }

  async getSummary(householdId: string | null) {
    if (!householdId) {
      throw new ForbiddenException('User must belong to a household');
    }

    const envelopes = await this.findAll(householdId);

    // Get current month's income
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);

    const incomeResult = await this.prisma.transaction.aggregate({
      where: {
        householdId,
        category: 'INCOME',
        transactionDate: {
          gte: startOfMonth,
          lte: endOfMonth,
        },
      },
      _sum: {
        amount: true,
      },
    });

    const totalIncome = incomeResult._sum.amount?.toNumber() ?? 0;
    const totalTargeted = envelopes.reduce((sum, e) => sum + e.targetAmount, 0);
    const totalSpent = envelopes.reduce((sum, e) => sum + e.spent, 0);
    const readyToSteward = totalIncome - totalTargeted;

    // Group envelopes by status
    const needsAttention = envelopes.filter(
      (e) => e.remaining < 0 || (e.percentUsed > 80 && e.percentUsed < 100),
    );
    const fullyFunded = envelopes.filter((e) => e.percentUsed >= 100);

    return {
      readyToSteward: Math.max(readyToSteward, 0),
      totalIncome,
      totalSpent,
      totalTargeted,
      envelopeStats: {
        total: envelopes.length,
        onTrack: envelopes.filter((e) => e.percentUsed <= 80).length,
        needsAttention: needsAttention.length,
        fullyFunded: fullyFunded.length,
      },
      needsAttentionEnvelopes: needsAttention.slice(0, 3),
    };
  }

  async findOne(id: string, householdId: string | null) {
    if (!householdId) {
      throw new ForbiddenException('User must belong to a household');
    }

    const envelope = await this.prisma.envelope.findFirst({
      where: {
        id,
        householdId,
        archivedAt: null,
      },
      include: {
        ownerUser: {
          select: {
            id: true,
            displayName: true,
          },
        },
      },
    });

    if (!envelope) {
      throw new NotFoundException('Envelope not found');
    }

    return {
      id: envelope.id,
      name: envelope.name,
      emoji: envelope.emoji,
      group: envelope.group,
      targetAmount: envelope.targetAmount.toNumber(),
      period: envelope.period,
      isPrivate: envelope.isPrivate,
      ownerUser: envelope.ownerUser,
      priority: envelope.priority,
      createdAt: envelope.createdAt,
      updatedAt: envelope.updatedAt,
    };
  }

  async create(householdId: string | null, createEnvelopeDto: CreateEnvelopeDto) {
    if (!householdId) {
      throw new ForbiddenException('User must belong to a household');
    }

    // Get max priority for ordering
    const maxPriority = await this.prisma.envelope.aggregate({
      where: { householdId },
      _max: { priority: true },
    });

    const envelope = await this.prisma.envelope.create({
      data: {
        householdId,
        ...createEnvelopeDto,
        priority: (maxPriority._max.priority ?? 0) + 1,
      },
    });

    return {
      id: envelope.id,
      name: envelope.name,
      emoji: envelope.emoji,
      group: envelope.group,
      targetAmount: envelope.targetAmount.toNumber(),
      period: envelope.period,
      isPrivate: envelope.isPrivate,
      priority: envelope.priority,
      createdAt: envelope.createdAt,
    };
  }

  async update(
    id: string,
    householdId: string | null,
    updateEnvelopeDto: UpdateEnvelopeDto,
  ) {
    if (!householdId) {
      throw new ForbiddenException('User must belong to a household');
    }

    const envelope = await this.prisma.envelope.findFirst({
      where: { id, householdId, archivedAt: null },
    });

    if (!envelope) {
      throw new NotFoundException('Envelope not found');
    }

    const updatedEnvelope = await this.prisma.envelope.update({
      where: { id },
      data: updateEnvelopeDto,
    });

    return {
      id: updatedEnvelope.id,
      name: updatedEnvelope.name,
      emoji: updatedEnvelope.emoji,
      group: updatedEnvelope.group,
      targetAmount: updatedEnvelope.targetAmount.toNumber(),
      period: updatedEnvelope.period,
      isPrivate: updatedEnvelope.isPrivate,
      priority: updatedEnvelope.priority,
      updatedAt: updatedEnvelope.updatedAt,
    };
  }

  async remove(id: string, householdId: string | null) {
    if (!householdId) {
      throw new ForbiddenException('User must belong to a household');
    }

    const envelope = await this.prisma.envelope.findFirst({
      where: { id, householdId, archivedAt: null },
    });

    if (!envelope) {
      throw new NotFoundException('Envelope not found');
    }

    await this.prisma.envelope.update({
      where: { id },
      data: { archivedAt: new Date() },
    });

    return { message: 'Envelope archived successfully' };
  }

  async assignFunds(householdId: string | null, assignFundsDto: AssignFundsDto) {
    if (!householdId) {
      throw new ForbiddenException('User must belong to a household');
    }

    // This is a conceptual operation - in a full implementation,
    // you might track assigned amounts separately from targets
    const results = await Promise.all(
      assignFundsDto.assignments.map(async (assignment) => {
        const envelope = await this.prisma.envelope.findFirst({
          where: { id: assignment.envelopeId, householdId, archivedAt: null },
        });

        if (!envelope) {
          return { envelopeId: assignment.envelopeId, success: false, error: 'Not found' };
        }

        // Update target amount (or you could track assigned separately)
        await this.prisma.envelope.update({
          where: { id: assignment.envelopeId },
          data: {
            targetAmount: envelope.targetAmount.toNumber() + assignment.amount,
          },
        });

        return { envelopeId: assignment.envelopeId, success: true };
      }),
    );

    return {
      message: 'Funds assigned successfully',
      results,
    };
  }

  async reallocateFunds(
    householdId: string | null,
    reallocateFundsDto: ReallocateFundsDto,
  ) {
    if (!householdId) {
      throw new ForbiddenException('User must belong to a household');
    }

    const { fromEnvelopeId, toEnvelopeId, amount } = reallocateFundsDto;

    const [fromEnvelope, toEnvelope] = await Promise.all([
      this.prisma.envelope.findFirst({
        where: { id: fromEnvelopeId, householdId, archivedAt: null },
      }),
      this.prisma.envelope.findFirst({
        where: { id: toEnvelopeId, householdId, archivedAt: null },
      }),
    ]);

    if (!fromEnvelope || !toEnvelope) {
      throw new NotFoundException('One or both envelopes not found');
    }

    await this.prisma.$transaction([
      this.prisma.envelope.update({
        where: { id: fromEnvelopeId },
        data: {
          targetAmount: Math.max(0, fromEnvelope.targetAmount.toNumber() - amount),
        },
      }),
      this.prisma.envelope.update({
        where: { id: toEnvelopeId },
        data: {
          targetAmount: toEnvelope.targetAmount.toNumber() + amount,
        },
      }),
    ]);

    return {
      message: 'Funds reallocated successfully',
      from: { id: fromEnvelopeId, name: fromEnvelope.name },
      to: { id: toEnvelopeId, name: toEnvelope.name },
      amount,
    };
  }
}

