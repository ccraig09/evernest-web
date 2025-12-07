import { PrismaClient } from '../generated/prisma';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding Money Shepherd database...');

  // Create pricing tiers
  const pricingTiers = [
    {
      code: 'FREE',
      name: 'Free',
      monthlyPriceCents: 0,
      currency: 'USD',
      maxHouseholds: 1,
      maxMembersPerHousehold: 1,
      monthlyAiTokenLimit4o: BigInt(10000), // 10k tokens
      monthlyAiTokenLimit4oMini: BigInt(100000), // 100k tokens
      maxInsightsPerMonth: 10,
      enableInvestments: false,
      enableCouplesHuddle: false,
    },
    {
      code: 'STEWARD',
      name: 'Steward',
      monthlyPriceCents: 999, // $9.99/month
      currency: 'USD',
      maxHouseholds: 1,
      maxMembersPerHousehold: 2,
      monthlyAiTokenLimit4o: BigInt(50000), // 50k tokens
      monthlyAiTokenLimit4oMini: BigInt(500000), // 500k tokens
      maxInsightsPerMonth: 50,
      enableInvestments: true,
      enableCouplesHuddle: true,
    },
    {
      code: 'SHEPHERD_PLUS',
      name: 'Shepherd Plus',
      monthlyPriceCents: 1999, // $19.99/month
      currency: 'USD',
      maxHouseholds: 1,
      maxMembersPerHousehold: 2,
      monthlyAiTokenLimit4o: BigInt(200000), // 200k tokens
      monthlyAiTokenLimit4oMini: BigInt(2000000), // 2M tokens
      maxInsightsPerMonth: null, // Unlimited
      enableInvestments: true,
      enableCouplesHuddle: true,
    },
  ];

  for (const tier of pricingTiers) {
    await prisma.pricingTier.upsert({
      where: { code: tier.code },
      update: tier,
      create: tier,
    });
    console.log(`  ✓ Pricing tier: ${tier.name}`);
  }

  console.log('');
  console.log('✅ Seeding complete!');
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error('❌ Seeding failed:', e);
    await prisma.$disconnect();
    process.exit(1);
  });

