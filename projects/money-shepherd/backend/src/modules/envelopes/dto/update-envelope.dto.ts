import { PartialType } from '@nestjs/mapped-types';
import { CreateEnvelopeDto } from './create-envelope.dto';
import { IsOptional, IsInt, Min } from 'class-validator';

export class UpdateEnvelopeDto extends PartialType(CreateEnvelopeDto) {
  @IsOptional()
  @IsInt()
  @Min(0)
  priority?: number;
}

