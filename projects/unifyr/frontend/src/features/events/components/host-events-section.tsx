"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { useEventsQuery } from "../hooks/use-events-query";
import { Calendar } from "lucide-react";

/**
 * HostEventsSection
 *
 * Displays the host's upcoming events.
 */
export function HostEventsSection() {
  const { data, isLoading, error } = useEventsQuery();

  if (isLoading) {
    return (
      <section className="rounded-3xl border border-white/10 bg-black/40 p-6 text-white">
        <h2 className="text-2xl font-semibold">Upcoming events</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="rounded-2xl border border-white/5 bg-white/5 p-4">
              <Skeleton className="h-3 w-16 bg-neutral-700" />
              <Skeleton className="mt-2 h-5 w-3/4 bg-neutral-700" />
              <Skeleton className="mt-1 h-4 w-1/2 bg-neutral-700" />
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="rounded-3xl border border-white/10 bg-black/40 p-6 text-white">
        <h2 className="text-2xl font-semibold">Upcoming events</h2>
        <p className="mt-4 text-sm text-red-400">Failed to load events.</p>
      </section>
    );
  }

  const events = data?.events ?? [];

  if (events.length === 0) {
    return (
      <section className="rounded-3xl border border-white/10 bg-black/40 p-6 text-white">
        <h2 className="text-2xl font-semibold">Upcoming events</h2>
        <div className="mt-6 text-center py-8">
          <Calendar className="mx-auto h-10 w-10 text-neutral-600 mb-3" />
          <p className="text-sm text-neutral-400">
            No upcoming events. Create your first event to get started!
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="rounded-3xl border border-white/10 bg-black/40 p-6 text-white">
      <h2 className="text-2xl font-semibold">Upcoming events</h2>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {events.slice(0, 4).map((event) => (
          <div
            key={event.id}
            className="rounded-2xl border border-white/5 bg-white/5 p-4"
          >
            <p className="text-xs uppercase tracking-[0.4em] text-slate-400">
              {event.category}
            </p>
            <h3 className="text-xl font-semibold">{event.name}</h3>
            <p className="text-sm text-slate-300">{event.location}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

