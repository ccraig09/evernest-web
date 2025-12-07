import {
  IsString,
  IsDateString,
  IsNumber,
  IsBoolean,
  IsOptional,
  IsEmail,
  IsArray,
  ValidateNested,
  Min,
} from "class-validator";
import { Type } from "class-transformer";

class ParkingLocationDto {
  @IsString()
  name: string;

  @IsString()
  address: string;

  @IsNumber()
  cost: number;

  @IsString()
  type: "garage" | "street" | "lot";
}

export class CreateEventDto {
  @IsString()
  name: string;

  @IsString()
  description: string;

  @IsDateString()
  startDate: string;

  @IsDateString()
  endDate: string;

  @IsString()
  location: string;

  @IsString()
  address: string;

  @IsString()
  city: string;

  @IsOptional()
  @IsString()
  state?: string;

  @IsOptional()
  @IsString()
  zipCode?: string;

  @IsOptional()
  @IsString()
  country?: string;

  @IsOptional()
  @IsNumber()
  latitude?: number;

  @IsOptional()
  @IsNumber()
  longitude?: number;

  @IsOptional()
  @IsNumber()
  @Min(1)
  expectedAttendance?: number;

  @IsOptional()
  @IsNumber()
  @Min(1)
  capacity?: number;

  @IsOptional()
  @IsString()
  parkingDetails?: string;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ParkingLocationDto)
  parkingLocations?: ParkingLocationDto[];

  @IsOptional()
  @IsString()
  securityMeasures?: string;

  @IsOptional()
  @IsBoolean()
  hasMetalDetectors?: boolean;

  @IsOptional()
  @IsBoolean()
  hasBagCheck?: boolean;

  @IsOptional()
  @IsString()
  prohibitedItems?: string;

  @IsOptional()
  @IsBoolean()
  hasFood?: boolean;

  @IsOptional()
  @IsBoolean()
  hasAlcohol?: boolean;

  @IsOptional()
  @IsBoolean()
  isFamilyFriendly?: boolean;

  @IsOptional()
  @IsBoolean()
  hasWiFi?: boolean;

  @IsOptional()
  @IsBoolean()
  hasElectricity?: boolean;

  @IsOptional()
  @IsBoolean()
  providesTables?: boolean;

  @IsOptional()
  @IsBoolean()
  providesChairs?: boolean;

  @IsOptional()
  @IsString()
  setupTime?: string;

  @IsOptional()
  @IsString()
  breakdownTime?: string;

  @IsString()
  contactName: string;

  @IsEmail()
  contactEmail: string;

  @IsString()
  contactPhone: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  imageUrls?: string[];
}

