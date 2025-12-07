import { IsString, IsEnum, IsUUID, MaxLength } from 'class-validator';

export enum FileType {
  CSV = 'CSV',
  PDF = 'PDF',
}

export class UploadStatementDto {
  @IsUUID()
  accountId!: string;

  @IsEnum(FileType)
  fileType!: FileType;

  @IsString()
  @MaxLength(255)
  fileName!: string;

  @IsString()
  fileContent!: string; // Base64 encoded or raw CSV content
}

