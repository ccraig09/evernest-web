/**
 * Seed script for Unifyr database
 *
 * Creates test users for development and testing:
 *   - host@example.com / Password123! (HOST role)
 *   - vendor@example.com / Password123! (VENDOR role)
 *   - attendee@example.com / Password123! (ATTENDEE role)
 *
 * Run with: npm run prisma:seed
 */

// Load environment variables synchronously before anything else
// eslint-disable-next-line @typescript-eslint/no-var-requires
const path = require("path");
// eslint-disable-next-line @typescript-eslint/no-var-requires
require("dotenv").config({ path: path.resolve(__dirname, "../.env") });

import { PrismaClient, UserRole, EventStatus } from "../generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import * as bcrypt from "bcrypt";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error("DATABASE_URL environment variable is not set");
}

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

// Test user credentials (plain text passwords hashed before insertion)
const TEST_USERS = [
  {
    email: "host@example.com",
    password: "Password123!",
    name: "Demo Host",
    role: UserRole.HOST,
  },
  {
    email: "vendor@example.com",
    password: "Password123!",
    name: "Demo Vendor",
    role: UserRole.VENDOR,
  },
  {
    email: "attendee@example.com",
    password: "Password123!",
    name: "Demo Attendee",
    role: UserRole.ATTENDEE,
  },
];

// Demo events (will be owned by the HOST user)
function getDemoEvents(hostId: string) {
  const now = new Date();
  const nextWeek = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
  const nextMonth = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);
  const twoMonths = new Date(now.getTime() + 60 * 24 * 60 * 60 * 1000);

  return [
    {
      name: "Tulsa Food & Wine Festival",
      description:
        "Join us for an unforgettable culinary experience featuring local restaurants, wineries, and craft breweries. Sample dishes from over 30 vendors while enjoying live music and entertainment.",
      startDate: new Date(nextWeek.setHours(11, 0, 0, 0)),
      endDate: new Date(nextWeek.setHours(20, 0, 0, 0)),
      status: EventStatus.PUBLISHED,
      location: "Gathering Place",
      address: "2650 S John Williams Way E",
      city: "Tulsa",
      state: "OK",
      zipCode: "74114",
      latitude: 36.1269,
      longitude: -95.9838,
      expectedAttendance: 5000,
      capacity: 6000,
      hasFood: true,
      hasAlcohol: true,
      isFamilyFriendly: true,
      hasWiFi: true,
      contactName: "Demo Host",
      contactEmail: "host@example.com",
      contactPhone: "(918) 555-0100",
      imageUrls: [],
      hostId,
      publishedAt: now,
    },
    {
      name: "Tulsa Artisan Market",
      description:
        "Discover unique handcrafted goods from local artisans and makers. From jewelry and ceramics to woodwork and textiles, find one-of-a-kind items while supporting small businesses.",
      startDate: new Date(nextMonth.setHours(9, 0, 0, 0)),
      endDate: new Date(nextMonth.setHours(17, 0, 0, 0)),
      status: EventStatus.PUBLISHED,
      location: "Philbrook Museum Gardens",
      address: "2727 S Rockford Rd",
      city: "Tulsa",
      state: "OK",
      zipCode: "74114",
      latitude: 36.1195,
      longitude: -95.9689,
      expectedAttendance: 2000,
      capacity: 2500,
      hasFood: true,
      hasAlcohol: false,
      isFamilyFriendly: true,
      hasWiFi: false,
      providesTables: true,
      providesChairs: true,
      contactName: "Demo Host",
      contactEmail: "host@example.com",
      contactPhone: "(918) 555-0100",
      imageUrls: [],
      hostId,
      publishedAt: now,
    },
    {
      name: "Route 66 Car Show & Swap Meet",
      description:
        "Classic cars, hot rods, and muscle cars line historic Route 66 for this annual celebration of automotive history. Vendors welcome for parts, memorabilia, and automotive services.",
      startDate: new Date(twoMonths.setHours(8, 0, 0, 0)),
      endDate: new Date(twoMonths.setHours(16, 0, 0, 0)),
      status: EventStatus.PUBLISHED,
      location: "Admiral Twin Drive-In",
      address: "7355 E Easton St",
      city: "Tulsa",
      state: "OK",
      zipCode: "74115",
      latitude: 36.1986,
      longitude: -95.8889,
      expectedAttendance: 3000,
      capacity: 4000,
      hasFood: true,
      hasAlcohol: true,
      isFamilyFriendly: true,
      hasWiFi: false,
      hasElectricity: true,
      parkingDetails: "Free parking available on-site",
      contactName: "Demo Host",
      contactEmail: "host@example.com",
      contactPhone: "(918) 555-0100",
      imageUrls: [],
      hostId,
      publishedAt: now,
    },
  ];
}

async function main() {
  console.log("🌱 Seeding database...\n");

  // Seed users
  console.log("Creating users...");
  let hostUser: { id: string } | null = null;

  for (const userData of TEST_USERS) {
    const hashedPassword = await bcrypt.hash(userData.password, 10);

    const user = await prisma.user.upsert({
      where: { email: userData.email },
      update: {
        password: hashedPassword,
        name: userData.name,
        role: userData.role,
      },
      create: {
        email: userData.email,
        password: hashedPassword,
        name: userData.name,
        role: userData.role,
      },
    });

    if (userData.role === UserRole.HOST) {
      hostUser = user;
    }

    console.log(`  ✓ ${user.role.padEnd(8)} → ${user.email}`);
  }

  // Seed events (owned by host user)
  if (hostUser) {
    console.log("\nCreating events...");
    const demoEvents = getDemoEvents(hostUser.id);

    for (const eventData of demoEvents) {
      const event = await prisma.event.upsert({
        where: {
          // Use a composite identifier: hostId + name (assumes unique event names per host)
          id: `seed-${eventData.name.toLowerCase().replace(/\s+/g, "-").slice(0, 30)}`,
        },
        update: eventData,
        create: {
          id: `seed-${eventData.name.toLowerCase().replace(/\s+/g, "-").slice(0, 30)}`,
          ...eventData,
        },
      });

      console.log(`  ✓ EVENT    → ${event.name}`);
    }
  }

  console.log("\n✅ Seed completed!");
  console.log("\nTest credentials:");
  console.log("  Email               Password");
  console.log("  ─────────────────── ────────────");
  for (const u of TEST_USERS) {
    console.log(`  ${u.email.padEnd(20)} ${u.password}`);
  }
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
