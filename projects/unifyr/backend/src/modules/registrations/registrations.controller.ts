import {
  Controller,
  Get,
  Post,
  Delete,
  Body,
  Param,
  UseGuards,
  HttpCode,
  HttpStatus,
} from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";
import { RegistrationsService } from "./registrations.service";
import { CreateRegistrationDto } from "./dto/create-registration.dto";
import { CurrentUser } from "../../common/decorators/current-user.decorator";
import { Roles } from "../../common/decorators/roles.decorator";
import { RolesGuard } from "../../common/guards/roles.guard";

@Controller("events/:eventId/register")
export class RegistrationsController {
  constructor(private readonly registrationsService: RegistrationsService) {}

  @Post()
  @UseGuards(AuthGuard("jwt"), RolesGuard)
  @Roles("ATTENDEE")
  @HttpCode(HttpStatus.CREATED)
  async registerForEvent(
    @Param("eventId") eventId: string,
    @CurrentUser() user: any,
    @Body() createRegistrationDto: CreateRegistrationDto
  ) {
    return this.registrationsService.registerForEvent(
      user.id,
      eventId,
      createRegistrationDto
    );
  }

  @Delete()
  @UseGuards(AuthGuard("jwt"), RolesGuard)
  @Roles("ATTENDEE")
  @HttpCode(HttpStatus.OK)
  async cancelRegistration(
    @Param("eventId") eventId: string,
    @CurrentUser() user: any
  ) {
    return this.registrationsService.cancelRegistration(user.id, eventId);
  }
}

// Separate controller for event registrations (HOST view)
@Controller("events/:eventId/registrations")
export class EventRegistrationsController {
  constructor(private readonly registrationsService: RegistrationsService) {}

  @Get()
  @UseGuards(AuthGuard("jwt"), RolesGuard)
  @Roles("HOST")
  async getEventRegistrations(
    @Param("eventId") eventId: string,
    @CurrentUser() user: any
  ) {
    return this.registrationsService.getRegistrationsByEvent(eventId, user.id);
  }
}

// Separate controller for attendee's own registrations
@Controller("attendee/registrations")
export class AttendeeRegistrationsController {
  constructor(private readonly registrationsService: RegistrationsService) {}

  @Get()
  @UseGuards(AuthGuard("jwt"), RolesGuard)
  @Roles("ATTENDEE")
  async getMyRegistrations(@CurrentUser() user: any) {
    return this.registrationsService.getRegistrationsByAttendee(user.id);
  }
}

