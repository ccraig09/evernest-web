/**
 * Events Feature Module
 *
 * Handles event discovery, creation, management, and display.
 * Wraps lib/api/events with feature-specific hooks and components.
 */

// Re-export hooks
export {
  useEventsQuery,
  useEvent,
  useCreateEvent,
  useUpdateEvent,
  useDeleteEvent,
  usePublishEvent,
  eventsKeys,
} from "./hooks";

// Re-export components
export {
  GuestBanner,
  TopPicksSection,
  DiscoverSection,
  EventsGrid,
  HostStatsCards,
  HostEventsSection,
} from "./components";

// Re-export types
export * from "./types";
