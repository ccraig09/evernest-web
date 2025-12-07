/**
 * Events Types
 *
 * Re-export and extend types from the API layer for feature use.
 */

// Re-export core event types from API layer
export type {
  Event,
  EventStatus,
  EventPreview,
  CreateEventData,
  UpdateEventData,
  EventsQuery,
  PaginatedEvents,
  ParkingLocation,
  EventHost,
} from "@/lib/api/events";

// Feature-specific types can be added here
export interface EventFiltersState {
  city?: string;
  state?: string;
  startDate?: string;
  endDate?: string;
  status?: string;
}

