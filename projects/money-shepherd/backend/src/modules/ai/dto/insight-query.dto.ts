import { IsOptional, IsEnum, IsBoolean, IsInt, Min, Max } from 'class-validator';
import { Transform } from 'class-transformer';

export enum InsightType {
  SPENDING_PATTERN = 'SPENDING_PATTERN',
  BNPL_INVENTORY = 'BNPL_INVENTORY',
  SUBSCRIPTION_AUDIT = 'SUBSCRIPTION_AUDIT',
  CASH_FLOW_ALERT = 'CASH_FLOW_ALERT',
  GOAL_PROGRESS = 'GOAL_PROGRESS',
  SPIRITUAL_ENCOURAGEMENT = 'SPIRITUAL_ENCOURAGEMENT',
}

export class InsightQueryDto {
  @IsOptional()
  @IsEnum(InsightType)
  type?: InsightType;

  @IsOptional()
  @Transform(({ value }) => value === 'true' || value === true)
  @IsBoolean()
  includeDismissed?: boolean;

  @IsOptional()
  @Transform(({ value }) => parseInt(value, 10))
  @IsInt()
  @Min(1)
  page?: number;

  @IsOptional()
  @Transform(({ value }) => parseInt(value, 10))
  @IsInt()
  @Min(1)
  @Max(100)
  limit?: number;
}

