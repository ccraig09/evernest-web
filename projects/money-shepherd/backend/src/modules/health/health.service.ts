import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

interface HealthCheckResponse {
  status: 'ok' | 'error';
  timestamp: string;
  service: string;
  version: string;
  uptime: number;
  database?: {
    status: 'connected' | 'disconnected';
    latency?: number;
  };
}

@Injectable()
export class HealthService {
  constructor(private readonly prisma: PrismaService) {}

  check(): HealthCheckResponse {
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
      service: 'money-shepherd-api',
      version: '1.0.0',
      uptime: process.uptime(),
    };
  }

  async checkDatabase(): Promise<HealthCheckResponse> {
    const start = Date.now();
    let dbStatus: 'connected' | 'disconnected' = 'disconnected';
    let latency: number | undefined;

    try {
      await this.prisma.$queryRaw`SELECT 1`;
      dbStatus = 'connected';
      latency = Date.now() - start;
    } catch {
      dbStatus = 'disconnected';
    }

    return {
      status: dbStatus === 'connected' ? 'ok' : 'error',
      timestamp: new Date().toISOString(),
      service: 'money-shepherd-api',
      version: '1.0.0',
      uptime: process.uptime(),
      database: {
        status: dbStatus,
        latency,
      },
    };
  }
}

