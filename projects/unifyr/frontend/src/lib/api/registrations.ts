import { apiFetch } from "./client";

// ============================================================================
// Types
// ============================================================================

export type RSVPStatus = "CONFIRMED" | "MAYBE" | "CANCELLED";

export interface EventSummary {
  id: string;
  name: string;
  startDate: string;
  location: string;
}

export interface Registration {
  id: string;
  rsvpStatus: RSVPStatus;
  ticketCount: number;
  optedIntoCommunityChat: boolean;
  event: EventSummary;
  createdAt: string;
}

export interface RegisterData {
  rsvpStatus: "CONFIRMED" | "MAYBE";
  ticketCount?: number;
  optedIntoCommunityChat?: boolean;
}

export interface RegisterResponse {
  id: string;
  rsvpStatus: RSVPStatus;
  ticketCount: number;
  optedIntoCommunityChat: boolean;
  event: {
    id: string;
    name: string;
  };
  createdAt: string;
}

export interface RegistrationsResponse {
  registrations: Registration[];
}

// ============================================================================
// API Functions
// ============================================================================

/**
 * Register/RSVP for an event (ATTENDEE role required)
 */
export async function registerForEvent(
  eventId: string,
  data: RegisterData
): Promise<RegisterResponse> {
  return apiFetch<RegisterResponse>(`/events/${eventId}/register`, {
    method: "POST",
    body: JSON.stringify({
      rsvpStatus: data.rsvpStatus,
      ticketCount: data.ticketCount ?? 1,
      optedIntoCommunityChat: data.optedIntoCommunityChat ?? false,
    }),
  });
}

/**
 * Cancel event registration (ATTENDEE role required)
 */
export async function cancelRegistration(eventId: string): Promise<void> {
  await apiFetch<{ message: string }>(`/events/${eventId}/register`, {
    method: "DELETE",
  });
}

/**
 * Get current user's event registrations (ATTENDEE role required)
 */
export async function getMyRegistrations(): Promise<Registration[]> {
  const response = await apiFetch<RegistrationsResponse>(
    "/attendee/registrations"
  );
  return response.registrations;
}

/**
 * Check if the current user is registered for an event
 */
export async function getRegistrationStatus(
  eventId: string
): Promise<Registration | null> {
  try {
    const registrations = await getMyRegistrations();
    return registrations.find((r) => r.event.id === eventId) ?? null;
  } catch {
    return null;
  }
}

