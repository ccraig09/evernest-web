import {
  Controller,
  Get,
  Post,
  Put,
  Body,
  Param,
  Query,
  UseGuards,
  HttpCode,
  HttpStatus,
} from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";
import { VendorApplicationsService } from "./vendor-applications.service";
import { CreateApplicationDto } from "./dto/create-application.dto";
import { UpdateApplicationStatusDto } from "./dto/update-application-status.dto";
import { CurrentUser } from "../../common/decorators/current-user.decorator";
import { Roles } from "../../common/decorators/roles.decorator";
import { RolesGuard } from "../../common/guards/roles.guard";

@Controller("events/:eventId/vendor-applications")
export class VendorApplicationsController {
  constructor(
    private readonly vendorApplicationsService: VendorApplicationsService
  ) {}

  @Post()
  @UseGuards(AuthGuard("jwt"), RolesGuard)
  @Roles("VENDOR")
  @HttpCode(HttpStatus.CREATED)
  async createApplication(
    @Param("eventId") eventId: string,
    @CurrentUser() user: any,
    @Body() createApplicationDto: CreateApplicationDto
  ) {
    return this.vendorApplicationsService.createApplication(
      user.id,
      eventId,
      createApplicationDto
    );
  }

  @Get()
  @UseGuards(AuthGuard("jwt"), RolesGuard)
  @Roles("HOST")
  async getApplicationsByEvent(
    @Param("eventId") eventId: string,
    @CurrentUser() user: any,
    @Query("status") status?: string
  ) {
    return this.vendorApplicationsService.getApplicationsByEvent(
      eventId,
      user.id,
      status
    );
  }

  @Put(":applicationId/approve")
  @UseGuards(AuthGuard("jwt"), RolesGuard)
  @Roles("HOST")
  @HttpCode(HttpStatus.OK)
  async approveApplication(
    @Param("eventId") eventId: string,
    @Param("applicationId") applicationId: string,
    @CurrentUser() user: any
  ) {
    return this.vendorApplicationsService.approveApplication(
      applicationId,
      eventId,
      user.id
    );
  }

  @Put(":applicationId/reject")
  @UseGuards(AuthGuard("jwt"), RolesGuard)
  @Roles("HOST")
  @HttpCode(HttpStatus.OK)
  async rejectApplication(
    @Param("eventId") eventId: string,
    @Param("applicationId") applicationId: string,
    @CurrentUser() user: any,
    @Body() updateStatusDto?: UpdateApplicationStatusDto
  ) {
    return this.vendorApplicationsService.rejectApplication(
      applicationId,
      eventId,
      user.id,
      updateStatusDto
    );
  }
}

// Separate controller for vendor's own applications
@Controller("vendor/applications")
export class VendorApplicationsUserController {
  constructor(
    private readonly vendorApplicationsService: VendorApplicationsService
  ) {}

  @Get()
  @UseGuards(AuthGuard("jwt"), RolesGuard)
  @Roles("VENDOR")
  async getMyApplications(
    @CurrentUser() user: any,
    @Query("status") status?: string
  ) {
    return this.vendorApplicationsService.getApplicationsByVendor(
      user.id,
      status
    );
  }
}

