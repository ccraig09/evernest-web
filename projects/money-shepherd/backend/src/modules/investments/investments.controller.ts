import { Controller, Get, Query } from '@nestjs/common';
import { InvestmentsService } from './investments.service';
import { CurrentUser, JwtPayload } from '../../common/decorators/current-user.decorator';
import { InvestmentQueryDto } from './dto/investment-query.dto';

@Controller('investments')
export class InvestmentsController {
  constructor(private readonly investmentsService: InvestmentsService) {}

  @Get('overview')
  async getOverview(@CurrentUser() user: JwtPayload) {
    return this.investmentsService.getOverview(user.householdId);
  }

  @Get('positions')
  async getPositions(
    @CurrentUser() user: JwtPayload,
    @Query() query: InvestmentQueryDto,
  ) {
    return this.investmentsService.getPositions(user.householdId, query);
  }
}

