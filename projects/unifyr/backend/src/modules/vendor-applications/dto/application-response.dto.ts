export class ApplicationResponseDto {
  id: string;
  status: string;
  businessName: string;
  description?: string;
  productsServices?: string;
  setupNotes?: string;
  specialRequirements?: string;
  vendor?: {
    id: string;
    name: string;
    email: string;
  };
  event?: {
    id: string;
    name: string;
    startDate: Date;
    location: string;
  };
  createdAt: Date;
  updatedAt: Date;
  reviewedAt?: Date;
}

