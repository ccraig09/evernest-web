import { Module } from "@nestjs/common";
import { VendorApplicationsController, VendorApplicationsUserController } from "./vendor-applications.controller";
import { VendorApplicationsService } from "./vendor-applications.service";
import { PrismaModule } from "../../prisma/prisma.module";
import { ThreadsModule } from "../threads/threads.module";

@Module({
  imports: [PrismaModule, ThreadsModule],
  controllers: [VendorApplicationsController, VendorApplicationsUserController],
  providers: [VendorApplicationsService],
  exports: [VendorApplicationsService],
})
export class VendorApplicationsModule {}

