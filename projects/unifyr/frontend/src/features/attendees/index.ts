/**
 * Attendees Feature Module
 *
 * Handles attendee-specific functionality: dashboard, saved events, RSVPs.
 * Wraps lib/api/registrations with feature-specific hooks.
 */

// Re-export hooks
export {
  useAttendeeRegistrations,
  useRsvp,
  useCancelRsvp,
  attendeeKeys,
} from "./hooks";

// Re-export components
export {
  UpcomingPlansSection,
  SavedEventsSection,
  AttendeeSummaryHeader,
  NextEventCard,
  AttendeeStatsRow,
  AttendeeEventRailCard,
  FeedToggle,
} from "./components";

// Re-export component types
export type { AttendeeEventStatus, FeedTab } from "./components";

// Re-export types
export * from "./types";
