import { Injectable, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { InvestmentQueryDto } from './dto/investment-query.dto';

@Injectable()
export class InvestmentsService {
  constructor(private readonly prisma: PrismaService) {}

  async getOverview(householdId: string | null) {
    if (!householdId) {
      throw new ForbiddenException('User must belong to a household');
    }

    const investments = await this.prisma.investment.findMany({
      where: { householdId },
      include: {
        account: {
          select: {
            id: true,
            name: true,
            institutionName: true,
          },
        },
      },
    });

    // Calculate totals
    const totalValue = investments.reduce(
      (sum, inv) => sum + (inv.currentValue?.toNumber() ?? 0),
      0,
    );
    const totalCostBasis = investments.reduce(
      (sum, inv) => sum + (inv.costBasis?.toNumber() ?? 0),
      0,
    );
    const totalGainLoss = totalValue - totalCostBasis;
    const totalGainLossPercent =
      totalCostBasis > 0 ? (totalGainLoss / totalCostBasis) * 100 : 0;

    // Group by asset class
    const byAssetClass = investments.reduce(
      (acc, inv) => {
        const assetClass = inv.assetClass;
        if (!acc[assetClass]) {
          acc[assetClass] = { value: 0, costBasis: 0, count: 0 };
        }
        acc[assetClass].value += inv.currentValue?.toNumber() ?? 0;
        acc[assetClass].costBasis += inv.costBasis?.toNumber() ?? 0;
        acc[assetClass].count += 1;
        return acc;
      },
      {} as Record<string, { value: number; costBasis: number; count: number }>,
    );

    // Group by account
    const byAccount = investments.reduce(
      (acc, inv) => {
        const accountId = inv.accountId ?? 'unlinked';
        const accountName = inv.account?.name ?? 'Unlinked';
        if (!acc[accountId]) {
          acc[accountId] = { name: accountName, value: 0, count: 0 };
        }
        acc[accountId].value += inv.currentValue?.toNumber() ?? 0;
        acc[accountId].count += 1;
        return acc;
      },
      {} as Record<string, { name: string; value: number; count: number }>,
    );

    return {
      summary: {
        totalValue,
        totalCostBasis,
        totalGainLoss,
        totalGainLossPercent,
        positionCount: investments.length,
      },
      allocation: {
        byAssetClass: Object.entries(byAssetClass).map(([assetClass, data]) => ({
          assetClass,
          value: data.value,
          costBasis: data.costBasis,
          count: data.count,
          percentage: totalValue > 0 ? (data.value / totalValue) * 100 : 0,
        })),
        byAccount: Object.entries(byAccount).map(([accountId, data]) => ({
          accountId,
          accountName: data.name,
          value: data.value,
          count: data.count,
          percentage: totalValue > 0 ? (data.value / totalValue) * 100 : 0,
        })),
      },
    };
  }

  async getPositions(householdId: string | null, query: InvestmentQueryDto) {
    if (!householdId) {
      throw new ForbiddenException('User must belong to a household');
    }

    const { accountId, assetClass, page = 1, limit = 50 } = query;

    const where = {
      householdId,
      ...(accountId && { accountId }),
      ...(assetClass && { assetClass }),
    };

    const [investments, total] = await Promise.all([
      this.prisma.investment.findMany({
        where,
        include: {
          account: {
            select: {
              id: true,
              name: true,
              institutionName: true,
            },
          },
        },
        orderBy: [{ currentValue: 'desc' }],
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.prisma.investment.count({ where }),
    ]);

    return {
      data: investments.map((inv) => ({
        id: inv.id,
        symbol: inv.symbol,
        name: inv.name,
        provider: inv.provider,
        assetClass: inv.assetClass,
        quantity: inv.quantity?.toNumber() ?? 0,
        costBasis: inv.costBasis?.toNumber() ?? 0,
        currentPrice: inv.currentPrice?.toNumber() ?? 0,
        currentValue: inv.currentValue?.toNumber() ?? 0,
        gainLoss:
          (inv.currentValue?.toNumber() ?? 0) - (inv.costBasis?.toNumber() ?? 0),
        currency: inv.currency,
        asOf: inv.asOf,
        account: inv.account,
      })),
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }
}

