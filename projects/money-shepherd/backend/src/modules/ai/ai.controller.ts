import { Controller, Get, Post, Patch, Param, Query } from '@nestjs/common';
import { AiService } from './ai.service';
import { CurrentUser, JwtPayload } from '../../common/decorators/current-user.decorator';
import { InsightQueryDto } from './dto/insight-query.dto';

@Controller('insights')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Get()
  async getInsights(
    @CurrentUser() user: JwtPayload,
    @Query() query: InsightQueryDto,
  ) {
    return this.aiService.getInsights(user.householdId, query);
  }

  @Post('refresh')
  async refreshInsights(@CurrentUser() user: JwtPayload) {
    return this.aiService.refreshInsights(user.householdId, user.sub);
  }

  @Patch(':id/dismiss')
  async dismissInsight(
    @CurrentUser() user: JwtPayload,
    @Param('id') id: string,
  ) {
    return this.aiService.dismissInsight(id, user.householdId);
  }

  @Patch(':id/pin')
  async togglePinInsight(
    @CurrentUser() user: JwtPayload,
    @Param('id') id: string,
  ) {
    return this.aiService.togglePinInsight(id, user.householdId);
  }
}

