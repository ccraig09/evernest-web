import { IsOptional, IsString } from "class-validator";

export class UpdateApplicationStatusDto {
  @IsOptional()
  @IsString()
  reason?: string;
}

