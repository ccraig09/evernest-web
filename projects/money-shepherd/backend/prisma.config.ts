import 'dotenv/config';
import { defineConfig, env } from 'prisma/config';

export default defineConfig({
  // Main entry for schema
  schema: 'prisma/schema.prisma',

  // Migrations configuration
  migrations: {
    path: 'prisma/migrations',
  },

  // Database connection URL (used by Prisma CLI for migrations)
  datasource: {
    url: env('DATABASE_URL'),
  },
});

