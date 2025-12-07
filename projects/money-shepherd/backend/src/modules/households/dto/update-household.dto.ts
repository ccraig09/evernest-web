import { IsString, IsOptional, IsEnum, MaxLength } from 'class-validator';

export enum HouseholdMode {
  SOLO = 'SOLO',
  COUPLE = 'COUPLE',
}

export class UpdateHouseholdDto {
  @IsOptional()
  @IsString()
  @MaxLength(100)
  name?: string;

  @IsOptional()
  @IsEnum(HouseholdMode)
  mode?: HouseholdMode;
}

