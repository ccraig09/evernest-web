"use client";

import { useRouter } from "next/navigation";
import { Bookmark } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { useEventsQuery } from "@/features/events";
import { AttendeeEventRailCard } from "./attendee-event-rail-card";
import { ArrowRight } from "lucide-react";

/**
 * SavedEventsSection
 *
 * Displays saved/bookmarked events for the attendee in a horizontal
 * reels-style feed.
 *
 * Note: Currently shows recommended events as a placeholder until
 * the saved events API is implemented.
 */
export function SavedEventsSection() {
  const router = useRouter();
  // TODO: Replace with actual saved events API when available
  const { data, isLoading, error } = useEventsQuery({ limit: 8 });

  if (isLoading) {
    return (
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-white">Saved events</h2>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-6 snap-x scrollbar-hide">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="min-w-[160px] w-[160px] h-[280px] bg-neutral-900 rounded-xl border border-white/10 flex-shrink-0 p-3"
            >
              <Skeleton className="w-full h-[60%] rounded-lg bg-neutral-700" />
              <Skeleton className="mt-3 h-4 w-3/4 bg-neutral-700" />
              <Skeleton className="mt-2 h-3 w-1/2 bg-neutral-700" />
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section>
        <h2 className="text-xl font-semibold text-white mb-4">Saved events</h2>
        <div className="rounded-3xl border border-red-500/30 bg-red-500/10 p-6 text-red-400">
          <p>Failed to load saved events.</p>
        </div>
      </section>
    );
  }

  const events = data?.events ?? [];

  if (events.length === 0) {
    return (
      <section>
        <h2 className="text-xl font-semibold text-white mb-4">Saved events</h2>
        <div className="rounded-3xl border border-white/10 bg-black/40 p-8 text-center">
          <Bookmark className="mx-auto h-10 w-10 text-neutral-600 mb-3" />
          <h3 className="text-lg font-semibold text-white mb-2">
            No saved events yet
          </h3>
          <p className="text-sm text-neutral-400 max-w-xs mx-auto mb-6">
            Explore events and tap the bookmark icon to save them for later.
          </p>
          <Button
            onClick={() => router.push("/events")}
            className="bg-primary hover:bg-primary/90 text-black font-bold"
          >
            Explore Events
          </Button>
        </div>
      </section>
    );
  }

  const handleEventClick = (eventId: string) => {
    router.push(`/events/${eventId}`);
  };

  return (
    <section>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-white">Saved events</h2>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => router.push("/events")}
          className="text-primary hover:text-primary/80 hover:bg-white/5"
        >
          See all <ArrowRight size={14} className="ml-1" />
        </Button>
      </div>
      <div className="flex gap-4 overflow-x-auto pb-6 snap-x scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0">
        {events.map((event) => {
          const eventDate = new Date(event.startDate);
          const formattedDate = new Intl.DateTimeFormat("en-US", {
            month: "short",
            day: "numeric",
          }).format(eventDate);
          const formattedTime = new Intl.DateTimeFormat("en-US", {
            hour: "numeric",
            minute: "2-digit",
            hour12: true,
          }).format(eventDate);

          return (
            <AttendeeEventRailCard
              key={event.id}
              id={event.id}
              title={event.name}
              date={formattedDate}
              time={formattedTime}
              host={event.host?.name || "Unknown Host"}
              thumbnailUrl={event.posterUrl}
              status="Saved"
              onClick={handleEventClick}
            />
          );
        })}
      </div>
    </section>
  );
}
