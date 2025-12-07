import { apiFetch } from "./client";

// ============================================================================
// Types
// ============================================================================

export type ThreadType = "HOST_VENDOR" | "ATTENDEE_COMMUNITY";

export interface MessageSender {
  id: string;
  name: string;
  avatarUrl?: string;
}

export interface Message {
  id: string;
  content: string;
  imageUrl?: string;
  sender: MessageSender;
  createdAt: string;
}

export interface ThreadSummary {
  id: string;
  type: ThreadType;
  name: string;
  lastMessageAt: string;
  messageCount: number;
  participantCount: number;
}

export interface EventInfo {
  id: string;
  name: string;
}

export interface Thread {
  id: string;
  type: ThreadType;
  name: string;
  event: EventInfo;
  messages: Message[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface ThreadsResponse {
  threads: ThreadSummary[];
}

export interface SendMessageData {
  content: string;
  imageUrl?: string;
}

export interface ThreadQuery {
  page?: number;
  limit?: number;
}

// ============================================================================
// API Functions
// ============================================================================

/**
 * Get all threads for an event
 */
export async function getEventThreads(eventId: string): Promise<ThreadSummary[]> {
  const response = await apiFetch<ThreadsResponse>(`/events/${eventId}/threads`);
  return response.threads;
}

/**
 * Get thread details with messages
 */
export async function getThread(
  threadId: string,
  query?: ThreadQuery
): Promise<Thread> {
  const params = new URLSearchParams();
  if (query?.page) params.set("page", String(query.page));
  if (query?.limit) params.set("limit", String(query.limit));

  const queryString = params.toString();
  const path = queryString
    ? `/threads/${threadId}?${queryString}`
    : `/threads/${threadId}`;

  return apiFetch<Thread>(path);
}

/**
 * Send a message to a thread
 */
export async function sendMessage(
  threadId: string,
  data: SendMessageData
): Promise<Message> {
  return apiFetch<Message>(`/threads/${threadId}/messages`, {
    method: "POST",
    body: JSON.stringify(data),
  });
}

/**
 * Join a thread (for ATTENDEE_COMMUNITY threads, opt-in)
 */
export async function joinThread(
  eventId: string,
  threadId: string
): Promise<void> {
  await apiFetch<{ message: string; threadId: string }>(
    `/events/${eventId}/threads/${threadId}/join`,
    {
      method: "POST",
    }
  );
}

/**
 * Get messages for a thread with pagination
 * (Convenience function that extracts just messages from getThread)
 */
export async function getMessages(
  threadId: string,
  page = 1,
  limit = 50
): Promise<{ messages: Message[]; hasMore: boolean }> {
  const thread = await getThread(threadId, { page, limit });
  return {
    messages: thread.messages,
    hasMore: thread.pagination.page < thread.pagination.totalPages,
  };
}

