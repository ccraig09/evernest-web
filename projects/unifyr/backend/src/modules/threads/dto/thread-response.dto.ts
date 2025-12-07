export class ThreadResponseDto {
  id: string;
  type: string;
  name?: string;
  description?: string;
  event: {
    id: string;
    name: string;
  };
  lastMessageAt?: Date;
  messageCount: number;
  participantCount: number;
  participants?: Array<{
    id: string;
    name: string;
    email: string;
  }>;
  createdAt: Date;
  updatedAt: Date;
}

