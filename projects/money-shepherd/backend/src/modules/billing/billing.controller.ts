import { Controller, Get, Post } from '@nestjs/common';
import { BillingService } from './billing.service';
import { CurrentUser, JwtPayload } from '../../common/decorators/current-user.decorator';
import { Public } from '../../common/decorators/public.decorator';

@Controller('billing')
export class BillingController {
  constructor(private readonly billingService: BillingService) {}

  @Public()
  @Get('pricing-tiers')
  async getPricingTiers() {
    return this.billingService.getPricingTiers();
  }

  @Get('subscription')
  async getSubscription(@CurrentUser() user: JwtPayload) {
    return this.billingService.getSubscription(user.householdId);
  }

  @Post('checkout-session')
  async createCheckoutSession(@CurrentUser() user: JwtPayload) {
    return this.billingService.createCheckoutSession(user.householdId);
  }
}

