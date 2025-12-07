import { Module } from "@nestjs/common";
import {
  RegistrationsController,
  EventRegistrationsController,
  AttendeeRegistrationsController,
} from "./registrations.controller";
import { RegistrationsService } from "./registrations.service";
import { PrismaModule } from "../../prisma/prisma.module";
import { ThreadsModule } from "../threads/threads.module";

@Module({
  imports: [PrismaModule, ThreadsModule],
  controllers: [
    RegistrationsController,
    EventRegistrationsController,
    AttendeeRegistrationsController,
  ],
  providers: [RegistrationsService],
  exports: [RegistrationsService],
})
export class RegistrationsModule {}

