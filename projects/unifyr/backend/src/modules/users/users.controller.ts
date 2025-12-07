import { Controller, Get, Put, Body, UseGuards } from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";
import { UsersService } from "./users.service";
import { UpdateUserDto } from "./dto/update-user.dto";
import { CurrentUser } from "../../common/decorators/current-user.decorator";

@Controller("users")
@UseGuards(AuthGuard("jwt"))
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get("me")
  async getCurrentUser(@CurrentUser() user: any) {
    return this.usersService.findOne(user.id);
  }

  @Put("me")
  async updateCurrentUser(@CurrentUser() user: any, @Body() updateDto: UpdateUserDto) {
    return this.usersService.update(user.id, updateDto);
  }
}

