import { NestFactory } from '@nestjs/core';
import { ValidationPipe, Logger } from '@nestjs/common';
import { config } from 'dotenv';
import { AppModule } from './app.module';
import { Request, Response, NextFunction } from 'express';

// Load .env before anything else
config();

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const logger = new Logger('HTTP');

  // Request logging middleware
  app.use((req: Request, res: Response, next: NextFunction) => {
    const start = Date.now();
    const { method, originalUrl } = req;

    res.on('finish', () => {
      const duration = Date.now() - start;
      const { statusCode } = res;
      const statusColor =
        statusCode >= 500
          ? '\x1b[31m' // red
          : statusCode >= 400
            ? '\x1b[33m' // yellow
            : statusCode >= 300
              ? '\x1b[36m' // cyan
              : '\x1b[32m'; // green

      logger.log(
        `${method} ${originalUrl} ${statusColor}${statusCode}\x1b[0m ${duration}ms`,
      );
    });

    next();
  });

  // Global prefix for all routes
  const apiPrefix = process.env.API_PREFIX || 'api/v1';
  app.setGlobalPrefix(apiPrefix);

  // Enable CORS
  const corsOrigin = process.env.CORS_ORIGIN || 'http://localhost:3000';
  app.enableCors({
    origin: corsOrigin,
    credentials: true,
  });

  // Global validation pipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Strip properties that don't have decorators
      forbidNonWhitelisted: true, // Throw error if non-whitelisted properties are present
      transform: true, // Automatically transform payloads to DTO instances
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  const port = process.env.PORT || 3002;
  await app.listen(port);

  console.log(
    `🐑 Money Shepherd Backend API running on: http://localhost:${port}/${apiPrefix}`,
  );
  console.log(
    `📊 Health check: http://localhost:${port}/${apiPrefix}/health`,
  );
}

bootstrap();

