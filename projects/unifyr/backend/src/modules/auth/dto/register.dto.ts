import { IsEmail, IsString, IsEnum, IsOptional, MinLength } from "class-validator";
import { UserRole } from "@prisma/generated";

export class RegisterDto {
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(8)
  password: string;

  @IsString()
  name: string;

  @IsEnum(UserRole)
  role: UserRole;

  @IsOptional()
  @IsString()
  phone?: string;
}

