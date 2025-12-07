import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  Logger,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../../prisma/prisma.service';
import { BillingService } from '../billing/billing.service';
import { InsightQueryDto } from './dto/insight-query.dto';

@Injectable()
export class AiService {
  private readonly logger = new Logger(AiService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly configService: ConfigService,
    private readonly billingService: BillingService,
  ) {}

  async getInsights(householdId: string | null, query: InsightQueryDto) {
    if (!householdId) {
      throw new ForbiddenException('User must belong to a household');
    }

    const { type, includeDismissed, page = 1, limit = 20 } = query;

    const where = {
      householdId,
      ...(type && { type }),
      ...(!includeDismissed && { dismissedAt: null }),
    };

    const [insights, total] = await Promise.all([
      this.prisma.insight.findMany({
        where,
        orderBy: [{ pinned: 'desc' }, { createdAt: 'desc' }],
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.prisma.insight.count({ where }),
    ]);

    return {
      data: insights.map((insight) => ({
        id: insight.id,
        type: insight.type,
        title: insight.title,
        body: insight.body,
        pinned: insight.pinned,
        dismissedAt: insight.dismissedAt,
        createdAt: insight.createdAt,
      })),
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async refreshInsights(householdId: string | null, userId: string) {
    if (!householdId) {
      throw new ForbiddenException('User must belong to a household');
    }

    // Check AI usage limits
    const usageCheck = await this.billingService.checkAiUsageLimit(
      householdId,
      'gpt-4o-mini',
    );

    if (!usageCheck.allowed && !usageCheck.unlimited) {
      throw new ForbiddenException(
        'Monthly AI usage limit reached. Please upgrade your plan.',
      );
    }

    // For MVP, generate some static insights based on transaction patterns
    // In a full implementation, this would call OpenAI
    const newInsights = await this.generateInsights(householdId, userId);

    return {
      message: 'Insights refreshed successfully',
      generated: newInsights.length,
      insights: newInsights,
    };
  }

  private async generateInsights(householdId: string, userId: string) {
    // Get recent transactions for analysis
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const transactions = await this.prisma.transaction.findMany({
      where: {
        householdId,
        transactionDate: { gte: thirtyDaysAgo },
      },
      orderBy: { transactionDate: 'desc' },
    });

    const insights: Array<{
      type: string;
      title: string;
      body: string;
    }> = [];

    // Check for BNPL patterns
    const bnplTransactions = transactions.filter(
      (t) =>
        t.originalDescription.toLowerCase().includes('affirm') ||
        t.originalDescription.toLowerCase().includes('klarna') ||
        t.originalDescription.toLowerCase().includes('afterpay') ||
        t.originalDescription.toLowerCase().includes('pay later'),
    );

    if (bnplTransactions.length > 3) {
      insights.push({
        type: 'BNPL_INVENTORY',
        title: 'BNPL Payments Detected',
        body: `I found ${bnplTransactions.length} buy-now-pay-later payments in the last 30 days. Would you like to create a cleanup plan to simplify your finances?`,
      });
    }

    // Check for subscription patterns
    const possibleSubscriptions = transactions.filter(
      (t) =>
        t.originalDescription.toLowerCase().includes('subscription') ||
        t.originalDescription.toLowerCase().includes('netflix') ||
        t.originalDescription.toLowerCase().includes('spotify') ||
        t.originalDescription.toLowerCase().includes('hulu'),
    );

    if (possibleSubscriptions.length > 0) {
      insights.push({
        type: 'SUBSCRIPTION_AUDIT',
        title: 'Recurring Subscriptions',
        body: `You have ${possibleSubscriptions.length} recurring subscription payments. Consider reviewing these to ensure they're all still valuable to you.`,
      });
    }

    // Add a spiritual encouragement
    insights.push({
      type: 'SPIRITUAL_ENCOURAGEMENT',
      title: 'A Word for Today',
      body: `"The plans of the diligent lead surely to abundance, but everyone who is hasty comes only to poverty." — Proverbs 21:5 (NLT)\n\nYou're doing the work of bringing order to your finances. That takes courage and faithfulness.`,
    });

    // Save insights to database
    const createdInsights = await Promise.all(
      insights.map((insight) =>
        this.prisma.insight.create({
          data: {
            householdId,
            userId,
            type: insight.type as 'SPENDING_PATTERN' | 'BNPL_INVENTORY' | 'SUBSCRIPTION_AUDIT' | 'CASH_FLOW_ALERT' | 'GOAL_PROGRESS' | 'SPIRITUAL_ENCOURAGEMENT',
            title: insight.title,
            body: insight.body,
          },
        }),
      ),
    );

    // Log AI usage (even for stub implementation)
    await this.prisma.aIUsageLog.create({
      data: {
        householdId,
        userId,
        model: 'gpt-4o-mini',
        feature: 'INSIGHTS',
        promptTokens: 0,
        completionTokens: 0,
        totalTokens: 0,
        costCents: 0,
      },
    });

    return createdInsights.map((i) => ({
      id: i.id,
      type: i.type,
      title: i.title,
      body: i.body,
      createdAt: i.createdAt,
    }));
  }

  async dismissInsight(id: string, householdId: string | null) {
    if (!householdId) {
      throw new ForbiddenException('User must belong to a household');
    }

    const insight = await this.prisma.insight.findFirst({
      where: { id, householdId },
    });

    if (!insight) {
      throw new NotFoundException('Insight not found');
    }

    await this.prisma.insight.update({
      where: { id },
      data: { dismissedAt: new Date() },
    });

    return { message: 'Insight dismissed' };
  }

  async togglePinInsight(id: string, householdId: string | null) {
    if (!householdId) {
      throw new ForbiddenException('User must belong to a household');
    }

    const insight = await this.prisma.insight.findFirst({
      where: { id, householdId },
    });

    if (!insight) {
      throw new NotFoundException('Insight not found');
    }

    const updated = await this.prisma.insight.update({
      where: { id },
      data: { pinned: !insight.pinned },
    });

    return {
      message: updated.pinned ? 'Insight pinned' : 'Insight unpinned',
      pinned: updated.pinned,
    };
  }
}

