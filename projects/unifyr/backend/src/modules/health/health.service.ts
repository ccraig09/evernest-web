import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";

@Injectable()
export class HealthService {
  constructor(private prisma: PrismaService) {}

  async getHealth() {
    // Check database connection
    let databaseStatus = "disconnected";
    try {
      await this.prisma.$queryRaw`SELECT 1`;
      databaseStatus = "connected";
    } catch (error) {
      databaseStatus = "error";
    }

    return {
      status: "ok",
      version: "1.0.0",
      timestamp: new Date().toISOString(),
      database: databaseStatus,
      uptime: process.uptime(),
    };
  }
}

