import {
  IsArray,
  ValidateNested,
  IsUUID,
  IsNumber,
  IsOptional,
} from 'class-validator';
import { Type } from 'class-transformer';

export class SplitItemDto {
  @IsUUID()
  envelopeId!: string;

  @IsNumber()
  allocatedAmount!: number;

  @IsOptional()
  @IsUUID()
  allocatedToUserId?: string;
}

export class CreateSplitDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => SplitItemDto)
  splits!: SplitItemDto[];
}

