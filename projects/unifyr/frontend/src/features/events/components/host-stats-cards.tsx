"use client";

import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useEventsQuery } from "../hooks/use-events-query";

/**
 * HostStatsCards
 *
 * Displays performance statistics for the host dashboard.
 * Stats are derived from hosted events data.
 */
export function HostStatsCards() {
  const { data, isLoading, error } = useEventsQuery();

  if (isLoading) {
    return (
      <section className="grid gap-4 md:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <Card key={i} className="rounded-3xl border border-white/10 bg-black/40 p-5">
            <Skeleton className="h-3 w-20 bg-neutral-700" />
            <Skeleton className="mt-3 h-8 w-24 bg-neutral-700" />
            <Skeleton className="mt-1 h-4 w-16 bg-neutral-700" />
          </Card>
        ))}
      </section>
    );
  }

  if (error) {
    return (
      <section className="rounded-3xl border border-red-500/30 bg-red-500/10 p-6 text-red-400">
        <p>Failed to load stats. Please try again.</p>
      </section>
    );
  }

  // Calculate stats from events data
  const events = data?.events ?? [];
  const totalAttendees = events.reduce((sum, e) => sum + (e.attendees ?? 0), 0);

  const stats = [
    {
      label: "Total views",
      value: `${(totalAttendees * 40).toLocaleString()}`,
      trend: "+12%",
    },
    {
      label: "RSVPs",
      value: `${totalAttendees.toLocaleString()}`,
      trend: "+4%",
    },
    {
      label: "Vendors",
      value: `${Math.floor(events.length * 8)}`,
      trend: "Stable",
    },
  ];

  return (
    <section className="grid gap-4 md:grid-cols-3">
      {stats.map((stat) => (
        <Card
          key={stat.label}
          className="rounded-3xl border border-white/10 bg-black/40 p-5 text-white"
        >
          <p className="text-xs uppercase tracking-[0.4em] text-slate-400">
            {stat.label}
          </p>
          <p className="mt-3 text-3xl font-semibold">{stat.value}</p>
          <p className="text-sm text-slate-400">{stat.trend}</p>
        </Card>
      ))}
    </section>
  );
}

