import { IsString, IsOptional, IsNotEmpty } from "class-validator";

export class CreateApplicationDto {
  @IsString()
  @IsNotEmpty()
  businessName: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsString()
  @IsOptional()
  productsServices?: string;

  @IsString()
  @IsOptional()
  setupNotes?: string;

  @IsString()
  @IsOptional()
  specialRequirements?: string;
}

