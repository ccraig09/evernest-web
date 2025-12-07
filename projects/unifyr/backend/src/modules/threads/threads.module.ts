import { Module } from "@nestjs/common";
import { ThreadsController, EventThreadsController } from "./threads.controller";
import { ThreadsService } from "./threads.service";
import { ThreadsGateway } from "./threads.gateway";
import { PrismaModule } from "../../prisma/prisma.module";
import { JwtModule } from "@nestjs/jwt";
import { ConfigModule } from "@nestjs/config";

@Module({
  imports: [PrismaModule, JwtModule, ConfigModule],
  controllers: [ThreadsController, EventThreadsController],
  providers: [ThreadsService, ThreadsGateway],
  exports: [ThreadsService, ThreadsGateway],
})
export class ThreadsModule {}

