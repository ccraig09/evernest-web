import { IsUUID, IsNumber, Min } from 'class-validator';

export class ReallocateFundsDto {
  @IsUUID()
  fromEnvelopeId!: string;

  @IsUUID()
  toEnvelopeId!: string;

  @IsNumber()
  @Min(0.01)
  amount!: number;
}

