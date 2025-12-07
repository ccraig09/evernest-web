"use client";

import { useRouter } from "next/navigation";
import { Calendar } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { useAttendeeRegistrations } from "../hooks/use-attendee-registrations";
import {
  AttendeeEventRailCard,
  type AttendeeEventStatus,
} from "./attendee-event-rail-card";

/**
 * UpcomingPlansSection
 *
 * Displays the attendee's upcoming event registrations in a horizontal
 * reels-style feed.
 */
export function UpcomingPlansSection() {
  const router = useRouter();
  const { data: registrations, isLoading, error } = useAttendeeRegistrations();

  if (isLoading) {
    return (
      <section>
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
      <section className="rounded-3xl border border-red-500/30 bg-red-500/10 p-6 text-red-400">
        <p>Failed to load your plans. Please try again.</p>
      </section>
    );
  }

  const upcomingRegistrations =
    registrations?.filter(
      (r) => r.rsvpStatus === "CONFIRMED" || r.rsvpStatus === "MAYBE"
    ) ?? [];

  if (upcomingRegistrations.length === 0) {
    return (
      <section className="rounded-3xl border border-white/10 bg-black/40 p-8 text-center">
        <Calendar className="mx-auto h-12 w-12 text-neutral-600 mb-4" />
        <h3 className="text-lg font-semibold text-white mb-2">
          No upcoming plans
        </h3>
        <p className="text-sm text-neutral-400">
          Explore events and RSVP to start building your schedule.
        </p>
      </section>
    );
  }

  const handleEventClick = (eventId: string) => {
    router.push(`/events/${eventId}`);
  };

  return (
    <section>
      <div className="flex gap-4 overflow-x-auto pb-6 snap-x scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0">
        {upcomingRegistrations.map((registration) => {
          const eventDate = new Date(registration.event.startDate);
          const formattedDate = new Intl.DateTimeFormat("en-US", {
            month: "short",
            day: "numeric",
          }).format(eventDate);
          const formattedTime = new Intl.DateTimeFormat("en-US", {
            hour: "numeric",
            minute: "2-digit",
            hour12: true,
          }).format(eventDate);

          const status: AttendeeEventStatus =
            registration.rsvpStatus === "MAYBE" ? "Maybe" : "Confirmed";

          return (
            <AttendeeEventRailCard
              key={registration.id}
              id={registration.event.id}
              title={registration.event.name}
              date={formattedDate}
              time={formattedTime}
              host="Event Host" // TODO: Add host info when available in API
              status={status}
              onClick={handleEventClick}
            />
          );
        })}
      </div>
    </section>
  );
}
