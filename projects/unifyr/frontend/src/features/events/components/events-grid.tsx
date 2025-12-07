"use client";

import { EventCard } from "@/components/shared/event-card";
import { EventCardSkeleton } from "@/components/shared/event-card-skeleton";
import { NoEventsEmpty } from "@/components/shared/empty-state";
import type { EventPreview } from "@/lib/api/events";

interface EventsGridProps {
  /** Events to display */
  events: EventPreview[];
  /** Loading state */
  isLoading?: boolean;
  /** Callback when an event card is clicked */
  onEventClick?: (eventId: string) => void;
  /** Number of skeleton cards to show while loading */
  skeletonCount?: number;
}

/**
 * EventsGrid
 *
 * Presentational component for displaying events in a responsive grid.
 * Can be used with any data source (hooks, server components, etc.)
 */
export function EventsGrid({
  events,
  isLoading = false,
  onEventClick,
  skeletonCount = 8,
}: EventsGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
        {Array.from({ length: skeletonCount }).map((_, i) => (
          <EventCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (events.length === 0) {
    return <NoEventsEmpty />;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
      {events.map((event) => (
        <EventCard
          key={event.id}
          event={event}
          variant="grid"
          onOpen={onEventClick}
        />
      ))}
    </div>
  );
}

