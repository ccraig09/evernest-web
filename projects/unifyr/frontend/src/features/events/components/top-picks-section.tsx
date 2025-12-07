"use client";

import { TopPicksRail } from "@/components/shared/top-picks-rail";
import { useEventsQuery } from "../hooks/use-events-query";
import { useAppChrome } from "@/lib/app-chrome-context";
import { EventCardSkeleton } from "@/components/shared/event-card-skeleton";

interface TopPicksSectionProps {
  /** Number of events to show (default: 6 for "Pick Six") */
  limit?: number;
}

/**
 * TopPicksSection
 *
 * Feature component that fetches and displays top picks events
 * using the TopPicksRail shared component.
 */
export function TopPicksSection({ limit = 6 }: TopPicksSectionProps) {
  const { data, isLoading, refetch } = useEventsQuery({ limit });
  const { openEventPreview } = useAppChrome();

  const handleSelectEvent = (eventId: string) => {
    const event = data?.events.find((e) => e.id === eventId);
    if (event) {
      openEventPreview(event);
    }
  };

  const handleRefresh = () => {
    refetch();
  };

  if (isLoading) {
    return (
      <div className="w-full mb-10">
        <div className="flex items-center justify-between mb-6 px-4">
          <h2 className="text-xl font-bold text-white">Pick Six</h2>
        </div>
        <div className="flex gap-4 overflow-hidden px-4 pb-8">
          {Array.from({ length: 6 }).map((_, i) => (
            <EventCardSkeleton key={i} variant="featured" />
          ))}
        </div>
      </div>
    );
  }

  const topPicks = data?.events.slice(0, limit) ?? [];

  return (
    <TopPicksRail
      events={topPicks}
      onSelectEvent={handleSelectEvent}
      onRefresh={handleRefresh}
    />
  );
}

