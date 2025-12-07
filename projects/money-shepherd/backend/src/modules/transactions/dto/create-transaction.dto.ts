import {
  IsString,
  IsNumber,
  IsEnum,
  IsOptional,
  IsDateString,
  MaxLength,
  IsUUID,
} from 'class-validator';

export enum TransactionCategory {
  INCOME = 'INCOME',
  BILLS = 'BILLS',
  FOOD = 'FOOD',
  TRANSPORTATION = 'TRANSPORTATION',
  DEBT = 'DEBT',
  KIDS = 'KIDS',
  TRAVEL = 'TRAVEL',
  GIVING = 'GIVING',
  ENTERTAINMENT = 'ENTERTAINMENT',
  SHOPPING = 'SHOPPING',
  HEALTH = 'HEALTH',
  PERSONAL = 'PERSONAL',
  OTHER = 'OTHER',
}

export enum TransactionStatus {
  PENDING = 'PENDING',
  POSTED = 'POSTED',
  VOIDED = 'VOIDED',
}

export class CreateTransactionDto {
  @IsUUID()
  accountId!: string;

  @IsDateString()
  transactionDate!: string;

  @IsOptional()
  @IsDateString()
  postedAt?: string;

  @IsNumber()
  amount!: number;

  @IsOptional()
  @IsString()
  @MaxLength(3)
  currency?: string;

  @IsString()
  @MaxLength(500)
  originalDescription!: string;

  @IsOptional()
  @IsString()
  @MaxLength(200)
  normalizedMerchantName?: string;

  @IsOptional()
  @IsEnum(TransactionCategory)
  category?: TransactionCategory;

  @IsOptional()
  @IsEnum(TransactionStatus)
  status?: TransactionStatus;

  @IsOptional()
  @IsString()
  @MaxLength(1000)
  notes?: string;

  @IsOptional()
  @IsUUID()
  envelopeId?: string;
}

