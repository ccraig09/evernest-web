import {
  IsArray,
  ValidateNested,
  IsUUID,
  IsNumber,
  Min,
} from 'class-validator';
import { Type } from 'class-transformer';

export class AssignmentItemDto {
  @IsUUID()
  envelopeId!: string;

  @IsNumber()
  @Min(0)
  amount!: number;
}

export class AssignFundsDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => AssignmentItemDto)
  assignments!: AssignmentItemDto[];
}

