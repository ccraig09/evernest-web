import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards } from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";
import { EventsService } from "./events.service";
import { CreateEventDto } from "./dto/create-event.dto";
import { UpdateEventDto } from "./dto/update-event.dto";
import { EventQueryDto } from "./dto/event-query.dto";
import { Roles } from "../../common/decorators/roles.decorator";
import { RolesGuard } from "../../common/guards/roles.guard";
import { CurrentUser } from "../../common/decorators/current-user.decorator";
import { Public } from "../../common/decorators/public.decorator";
import { UserRole } from "@prisma/generated";

@Controller("events")
export class EventsController {
  constructor(private readonly eventsService: EventsService) {}

  @Public()
  @Get()
  findAll(@Query() query: EventQueryDto) {
    return this.eventsService.findAll(query);
  }

  @Public()
  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.eventsService.findOne(id);
  }

  @Post()
  @UseGuards(AuthGuard("jwt"), RolesGuard)
  @Roles(UserRole.HOST)
  create(@CurrentUser() user: any, @Body() createDto: CreateEventDto) {
    return this.eventsService.create(user.id, createDto);
  }

  @Put(":id")
  @UseGuards(AuthGuard("jwt"), RolesGuard)
  @Roles(UserRole.HOST)
  update(@Param("id") id: string, @CurrentUser() user: any, @Body() updateDto: UpdateEventDto) {
    return this.eventsService.update(id, user.id, updateDto);
  }

  @Delete(":id")
  @UseGuards(AuthGuard("jwt"), RolesGuard)
  @Roles(UserRole.HOST)
  remove(@Param("id") id: string, @CurrentUser() user: any) {
    return this.eventsService.remove(id, user.id);
  }

  @Post(":id/publish")
  @UseGuards(AuthGuard("jwt"), RolesGuard)
  @Roles(UserRole.HOST)
  publish(@Param("id") id: string, @CurrentUser() user: any) {
    return this.eventsService.publish(id, user.id);
  }
}

