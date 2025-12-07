import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class BillingService {
  constructor(private readonly prisma: PrismaService) {}

  async getPricingTiers() {
    const tiers = await this.prisma.pricingTier.findMany({
      orderBy: { monthlyPriceCents: 'asc' },
    });

    return tiers.map((tier) => ({
      id: tier.id,
      code: tier.code,
      name: tier.name,
      monthlyPrice: tier.monthlyPriceCents / 100,
      currency: tier.currency,
      features: {
        maxHouseholds: tier.maxHouseholds,
        maxMembersPerHousehold: tier.maxMembersPerHousehold,
        monthlyAiTokenLimit4o: tier.monthlyAiTokenLimit4o?.toString(),
        monthlyAiTokenLimit4oMini: tier.monthlyAiTokenLimit4oMini?.toString(),
        maxInsightsPerMonth: tier.maxInsightsPerMonth,
        enableInvestments: tier.enableInvestments,
        enableCouplesHuddle: tier.enableCouplesHuddle,
      },
    }));
  }

  async getSubscription(householdId: string | null) {
    if (!householdId) {
      throw new ForbiddenException('User must belong to a household');
    }

    const subscription = await this.prisma.subscription.findFirst({
      where: { householdId },
      include: {
        pricingTier: true,
      },
    });

    if (!subscription) {
      throw new NotFoundException('No subscription found for this household');
    }

    return {
      id: subscription.id,
      status: subscription.status,
      tier: {
        code: subscription.pricingTier.code,
        name: subscription.pricingTier.name,
        monthlyPrice: subscription.pricingTier.monthlyPriceCents / 100,
      },
      currentPeriodStart: subscription.currentPeriodStart,
      currentPeriodEnd: subscription.currentPeriodEnd,
      trialEndsAt: subscription.trialEndsAt,
      billingProvider: subscription.billingProvider,
    };
  }

  async createCheckoutSession(householdId: string | null) {
    if (!householdId) {
      throw new ForbiddenException('User must belong to a household');
    }

    // This is a stub for Stripe/Paddle integration
    // In a real implementation, you would:
    // 1. Create a Stripe checkout session
    // 2. Return the session URL for redirect

    return {
      message: 'Checkout session stub',
      note: 'Stripe integration not yet implemented',
      url: 'https://checkout.stripe.com/stub-session',
    };
  }

  async checkAiUsageLimit(householdId: string, model: 'gpt-4o' | 'gpt-4o-mini') {
    const subscription = await this.prisma.subscription.findFirst({
      where: { householdId },
      include: { pricingTier: true },
    });

    if (!subscription) {
      return { allowed: false, reason: 'No active subscription' };
    }

    // Get current month's usage
    const startOfMonth = new Date();
    startOfMonth.setDate(1);
    startOfMonth.setHours(0, 0, 0, 0);

    const usage = await this.prisma.aIUsageLog.aggregate({
      where: {
        householdId,
        model,
        createdAt: { gte: startOfMonth },
      },
      _sum: { totalTokens: true },
    });

    const usedTokens = usage._sum.totalTokens ?? 0;
    const limit =
      model === 'gpt-4o'
        ? subscription.pricingTier.monthlyAiTokenLimit4o
        : subscription.pricingTier.monthlyAiTokenLimit4oMini;

    if (!limit) {
      return { allowed: true, unlimited: true };
    }

    const limitNumber = Number(limit);
    const remaining = limitNumber - usedTokens;

    return {
      allowed: remaining > 0,
      used: usedTokens,
      limit: limitNumber,
      remaining: Math.max(0, remaining),
    };
  }
}

