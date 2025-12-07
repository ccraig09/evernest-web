import { Controller, Get, Patch, Body } from '@nestjs/common';
import { HouseholdsService } from './households.service';
import { CurrentUser, JwtPayload } from '../../common/decorators/current-user.decorator';
import { UpdateHouseholdDto } from './dto/update-household.dto';

@Controller('households')
export class HouseholdsController {
  constructor(private readonly householdsService: HouseholdsService) {}

  @Get('current')
  async getCurrent(@CurrentUser() user: JwtPayload) {
    return this.householdsService.getCurrentHousehold(user.sub);
  }

  @Patch('current')
  async updateCurrent(
    @CurrentUser() user: JwtPayload,
    @Body() updateHouseholdDto: UpdateHouseholdDto,
  ) {
    return this.householdsService.updateHousehold(user.sub, updateHouseholdDto);
  }

  @Get('current/members')
  async getMembers(@CurrentUser() user: JwtPayload) {
    return this.householdsService.getHouseholdMembers(user.sub);
  }
}

