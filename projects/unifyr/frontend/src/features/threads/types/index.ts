/**
 * Threads Types
 *
 * Re-export and extend types from the API layer for feature use.
 */

// Re-export thread types from API layer
export type {
  Thread,
  ThreadSummary,
  ThreadType,
  Message,
  MessageSender,
  SendMessageData,
  ThreadQuery,
} from "@/lib/api/threads";

// Feature-specific types
export interface ThreadPreview {
  id: string;
  participantName: string;
  participantAvatar?: string;
  lastMessage?: string;
  lastMessageAt?: string;
  unreadCount: number;
}

// Alias for creating threads (when API supports it)
export interface CreateThreadData {
  eventId: string;
  type: "HOST_VENDOR" | "ATTENDEE_COMMUNITY";
  name: string;
}
