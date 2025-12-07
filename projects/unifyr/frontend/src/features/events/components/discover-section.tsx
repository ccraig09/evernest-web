"use client";

import { EventCard } from "@/components/shared/event-card";
import { EventCardSkeleton } from "@/components/shared/event-card-skeleton";
import { NoEventsEmpty } from "@/components/shared/empty-state";
import { useEventsQuery } from "../hooks/use-events-query";
import { useAppChrome } from "@/lib/app-chrome-context";

interface DiscoverSectionProps {
  /** Title to display (default: "Discover") */
  title?: string;
  /** Whether to show the event count badge */
  showCount?: boolean;
}

/**
 * DiscoverSection
 *
 * Feature component that fetches and displays a grid of events
 * for discovery. Uses React Query for data fetching and caching.
 */
export function DiscoverSection({
  title = "Discover",
  showCount = true,
}: DiscoverSectionProps) {
  const { data, isLoading, error } = useEventsQuery();
  const { openEventPreview } = useAppChrome();

  const handleOpenEvent = (eventId: string) => {
    const event = data?.events.find((e) => e.id === eventId);
    if (event) {
      openEventPreview(event);
    }
  };

  if (isLoading) {
    return (
      <div className="pb-20">
        <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
          {title}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <EventCardSkeleton key={i} />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="pb-20">
        <h2 className="text-xl font-bold text-white mb-6">{title}</h2>
        <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
          Failed to load events. Please try again later.
        </div>
      </div>
    );
  }

  const events = data?.events ?? [];

  if (events.length === 0) {
    return (
      <div className="pb-20">
        <h2 className="text-xl font-bold text-white mb-6">{title}</h2>
        <NoEventsEmpty />
      </div>
    );
  }

  return (
    <div className="pb-20">
      <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
        {title}
        {showCount && (
          <span className="text-neutral-500 text-sm font-normal">
            {events.length} events
          </span>
        )}
      </h2>

      {/* Event Grid - 4 cols on xl, 3 on lg, 2 on sm, 1 on mobile */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
        {events.map((event) => (
          <EventCard
            key={event.id}
            event={event}
            variant="grid"
            onOpen={handleOpenEvent}
          />
        ))}
      </div>
    </div>
  );
}

