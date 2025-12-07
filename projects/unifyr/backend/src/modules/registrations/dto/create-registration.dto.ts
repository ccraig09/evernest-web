import { IsString, IsBoolean, IsNumber, IsOptional, IsIn, Min } from "class-validator";

export class CreateRegistrationDto {
  @IsString()
  @IsIn(["CONFIRMED", "MAYBE"])
  rsvpStatus: "CONFIRMED" | "MAYBE";

  @IsNumber()
  @Min(1)
  ticketCount: number;

  @IsBoolean()
  @IsOptional()
  optedIntoCommunityChat?: boolean;
}

