export class MessageResponseDto {
  id: string;
  content: string;
  imageUrl?: string;
  sender: {
    id: string;
    name: string;
    email: string;
    avatarUrl?: string;
  };
  threadId: string;
  isEdited: boolean;
  editedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

