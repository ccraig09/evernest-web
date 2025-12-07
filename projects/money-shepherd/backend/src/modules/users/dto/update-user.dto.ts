import { IsString, IsOptional, MaxLength, IsUrl, IsObject } from 'class-validator';

export class UpdateUserDto {
  @IsOptional()
  @IsString()
  @MaxLength(100)
  firstName?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  lastName?: string;

  @IsOptional()
  @IsUrl()
  avatarUrl?: string;

  @IsOptional()
  @IsObject()
  spiritualPreferences?: {
    scriptureEnabled?: boolean;
    prayerPromptsEnabled?: boolean;
    preferredTranslation?: string;
  };
}

