export class RegistrationResponseDto {
  id: string;
  rsvpStatus: string;
  ticketCount: number;
  optedIntoCommunityChat: boolean;
  attendee?: {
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
}

