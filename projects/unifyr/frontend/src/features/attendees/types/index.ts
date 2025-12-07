/**
 * Attendees Types
 *
 * Re-export and extend types from the API layer for feature use.
 */

// Re-export registration types from API layer
export type {
  Registration,
  RegisterData,
  RSVPStatus,
  EventSummary,
} from "@/lib/api/registrations";

// Alias for clarity in attendee context
export type { RegisterData as CreateRegistrationData } from "@/lib/api/registrations";

// Feature-specific types
export interface AttendeeStats {
  upcomingEventsCount: number;
  savedEventsCount: number;
  pastEventsCount: number;
}
