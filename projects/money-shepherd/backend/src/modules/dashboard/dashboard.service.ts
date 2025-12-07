import { Injectable, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { EnvelopesService } from '../envelopes/envelopes.service';

@Injectable()
export class DashboardService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly envelopesService: EnvelopesService,
  ) {}

  async getSummary(householdId: string | null, userId: string) {
    if (!householdId) {
      throw new ForbiddenException('User must belong to a household');
    }

    // Get envelope summary (includes "Ready to Steward" calculation)
    const envelopeSummary = await this.envelopesService.getSummary(householdId);

    // Get current month date range
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);

    // Get recent transactions count
    const recentTransactionsCount = await this.prisma.transaction.count({
      where: {
        householdId,
        transactionDate: {
          gte: startOfMonth,
          lte: endOfMonth,
        },
      },
    });

    // Get unreviewed transactions count
    const unreviewedCount = await this.prisma.transaction.count({
      where: {
        householdId,
        isReviewed: false,
      },
    });

    // Get active insights (not dismissed, limit 3)
    const activeInsights = await this.prisma.insight.findMany({
      where: {
        householdId,
        dismissedAt: null,
      },
      orderBy: [{ pinned: 'desc' }, { createdAt: 'desc' }],
      take: 3,
      select: {
        id: true,
        type: true,
        title: true,
        body: true,
        pinned: true,
        createdAt: true,
      },
    });

    // Get user info
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        firstName: true,
        displayName: true,
        spiritualPreferences: true,
      },
    });

    // Get a scripture for the day (simple rotation based on day of year)
    const scriptures = [
      {
        verse: 'The plans of the diligent lead surely to abundance.',
        reference: 'Proverbs 21:5 (NLT)',
      },
      {
        verse: 'If you are faithful in little things, you will be faithful in large ones.',
        reference: 'Luke 16:10 (NLT)',
      },
      {
        verse: "Don't worry about anything; instead, pray about everything.",
        reference: 'Philippians 4:6 (NLT)',
      },
      {
        verse: 'So don\'t worry about tomorrow, for tomorrow will bring its own worries.',
        reference: 'Matthew 6:34 (NLT)',
      },
      {
        verse: 'Honor the Lord with your wealth and with the best part of everything you produce.',
        reference: 'Proverbs 3:9 (NLT)',
      },
      {
        verse: 'For where your treasure is, there your heart will be also.',
        reference: 'Matthew 6:21 (NLT)',
      },
      {
        verse: 'The blessing of the Lord makes a person rich, and he adds no sorrow with it.',
        reference: 'Proverbs 10:22 (NLT)',
      },
    ];
    const dayOfYear = Math.floor(
      (now.getTime() - new Date(now.getFullYear(), 0, 0).getTime()) /
        (1000 * 60 * 60 * 24),
    );
    const todayScripture = scriptures[dayOfYear % scriptures.length];

    // Generate greeting based on time of day
    const hour = now.getHours();
    let greeting = 'Good morning';
    if (hour >= 12 && hour < 17) {
      greeting = 'Good afternoon';
    } else if (hour >= 17) {
      greeting = 'Good evening';
    }

    return {
      greeting: `${greeting}, ${user?.firstName || 'friend'}`,
      scripture: todayScripture,
      readyToSteward: envelopeSummary.readyToSteward,
      periodSummary: {
        income: envelopeSummary.totalIncome,
        spending: envelopeSummary.totalSpent,
        net: envelopeSummary.totalIncome - envelopeSummary.totalSpent,
        transactionCount: recentTransactionsCount,
        unreviewedCount,
      },
      envelopeHealth: {
        total: envelopeSummary.envelopeStats.total,
        onTrack: envelopeSummary.envelopeStats.onTrack,
        needsAttention: envelopeSummary.envelopeStats.needsAttention,
        fullyFunded: envelopeSummary.envelopeStats.fullyFunded,
      },
      needsAttentionEnvelopes: envelopeSummary.needsAttentionEnvelopes,
      insights: activeInsights,
    };
  }
}

