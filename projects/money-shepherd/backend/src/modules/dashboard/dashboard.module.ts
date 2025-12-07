import { Module } from '@nestjs/common';
import { DashboardController } from './dashboard.controller';
import { DashboardService } from './dashboard.service';
import { EnvelopesModule } from '../envelopes/envelopes.module';

@Module({
  imports: [EnvelopesModule],
  controllers: [DashboardController],
  providers: [DashboardService],
})
export class DashboardModule {}

