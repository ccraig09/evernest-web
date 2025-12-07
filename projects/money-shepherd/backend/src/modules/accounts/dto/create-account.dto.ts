import {
  IsString,
  IsEnum,
  IsOptional,
  MaxLength,
  IsNumber,
} from 'class-validator';

export enum AccountType {
  CHECKING = 'CHECKING',
  SAVINGS = 'SAVINGS',
  CREDIT_CARD = 'CREDIT_CARD',
  BNPL = 'BNPL',
  CASH_APP = 'CASH_APP',
  INVESTMENT = 'INVESTMENT',
  OTHER = 'OTHER',
}

export class CreateAccountDto {
  @IsEnum(AccountType)
  type!: AccountType;

  @IsString()
  @MaxLength(100)
  name!: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  institutionName?: string;

  @IsOptional()
  @IsString()
  @MaxLength(4)
  last4?: string;

  @IsOptional()
  @IsString()
  @MaxLength(3)
  currency?: string;

  @IsOptional()
  @IsNumber()
  currentBalance?: number;

  @IsOptional()
  @IsNumber()
  availableBalance?: number;
}

