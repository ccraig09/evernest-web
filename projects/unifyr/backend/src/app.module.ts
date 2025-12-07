import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { APP_GUARD } from "@nestjs/core";
import { PrismaModule } from "./prisma/prisma.module";
import { CommonModule } from "./common/common.module";
import { HealthModule } from "./modules/health/health.module";
import { AuthModule } from "./modules/auth/auth.module";
import { UsersModule } from "./modules/users/users.module";
import { EventsModule } from "./modules/events/events.module";
import { VendorApplicationsModule } from "./modules/vendor-applications/vendor-applications.module";
import { RegistrationsModule } from "./modules/registrations/registrations.module";
import { ThreadsModule } from "./modules/threads/threads.module";
import { JwtAuthGuard } from "./common/guards/jwt-auth.guard";

@Module({
  imports: [
    // Configuration module (loads .env)
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: [".env", ".env.local"],
    }),
    // Common module (JWT, Passport)
    CommonModule,
    // Database module
    PrismaModule,
    // Feature modules
    HealthModule,
    AuthModule,
    UsersModule,
    EventsModule,
    VendorApplicationsModule,
    RegistrationsModule,
    ThreadsModule,
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
  ],
})
export class AppModule {}

