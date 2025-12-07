import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
  UseGuards,
  HttpCode,
  HttpStatus,
  ParseIntPipe,
  DefaultValuePipe,
} from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";
import { ThreadsService } from "./threads.service";
import { CreateMessageDto } from "./dto/create-message.dto";
import { CurrentUser } from "../../common/decorators/current-user.decorator";

@Controller("events/:eventId/threads")
export class EventThreadsController {
  constructor(private readonly threadsService: ThreadsService) {}

  @Get()
  @UseGuards(AuthGuard("jwt"))
  async getThreadsByEvent(
    @Param("eventId") eventId: string,
    @CurrentUser() user: any
  ) {
    return this.threadsService.getThreadsByEvent(eventId, user.id);
  }

  @Post(":threadId/join")
  @UseGuards(AuthGuard("jwt"))
  @HttpCode(HttpStatus.OK)
  async joinThread(
    @Param("eventId") eventId: string,
    @Param("threadId") threadId: string,
    @CurrentUser() user: any
  ) {
    return this.threadsService.joinThread(threadId, user.id);
  }
}

@Controller("threads")
export class ThreadsController {
  constructor(private readonly threadsService: ThreadsService) {}

  @Get(":threadId")
  @UseGuards(AuthGuard("jwt"))
  async getThreadById(
    @Param("threadId") threadId: string,
    @CurrentUser() user: any,
    @Query("page", new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query("limit", new DefaultValuePipe(50), ParseIntPipe) limit: number
  ) {
    return this.threadsService.getThreadById(threadId, user.id, page, limit);
  }

  @Post(":threadId/messages")
  @UseGuards(AuthGuard("jwt"))
  @HttpCode(HttpStatus.CREATED)
  async createMessage(
    @Param("threadId") threadId: string,
    @CurrentUser() user: any,
    @Body() createMessageDto: CreateMessageDto
  ) {
    return this.threadsService.createMessage(threadId, user.id, createMessageDto);
  }
}

