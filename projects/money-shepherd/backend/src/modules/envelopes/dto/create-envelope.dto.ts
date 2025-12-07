import {
  IsString,
  IsEnum,
  IsOptional,
  IsNumber,
  IsBoolean,
  IsUUID,
  MaxLength,
  Min,
} from 'class-validator';

export enum EnvelopeGroup {
  ESSENTIALS = 'ESSENTIALS',
  DEBT_FREEDOM = 'DEBT_FREEDOM',
  FAMILY = 'FAMILY',
  PERSONAL = 'PERSONAL',
  GENEROSITY = 'GENEROSITY',
  GOALS = 'GOALS',
  OTHER = 'OTHER',
}

export enum EnvelopePeriod {
  MONTHLY = 'MONTHLY',
  WEEKLY = 'WEEKLY',
  CUSTOM = 'CUSTOM',
}

export class CreateEnvelopeDto {
  @IsString()
  @MaxLength(100)
  name!: string;

  @IsOptional()
  @IsString()
  @MaxLength(10)
  emoji?: string;

  @IsEnum(EnvelopeGroup)
  group!: EnvelopeGroup;

  @IsNumber()
  @Min(0)
  targetAmount!: number;

  @IsOptional()
  @IsEnum(EnvelopePeriod)
  period?: EnvelopePeriod;

  @IsOptional()
  @IsBoolean()
  isPrivate?: boolean;

  @IsOptional()
  @IsUUID()
  ownerUserId?: string;
}

