import { Module } from "@nestjs/common";
import { EventsController } from "./events.controller";
import { EventsService } from "./events.service";
import { PrismaModule } from "../../prisma/prisma.module";
import { ThreadsModule } from "../threads/threads.module";

@Module({
  imports: [PrismaModule, ThreadsModule],
  controllers: [EventsController],
  providers: [EventsService],
  exports: [EventsService],
})
export class EventsModule {}

