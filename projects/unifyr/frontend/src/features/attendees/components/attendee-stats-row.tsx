"use client";

import { Calendar, Bookmark, Users, MapPin } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import type { LucideIcon } from "lucide-react";

interface StatItemProps {
  label: string;
  value: number | string;
  icon: LucideIcon;
}

function StatItem({ label, value, icon: Icon }: StatItemProps) {
  return (
    <Card className="rounded-xl border border-white/10 bg-black/40 p-4 flex-1 min-w-[130px]">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-neutral-800 rounded-lg text-primary">
          <Icon size={20} />
        </div>
        <div>
          <div className="text-2xl font-bold text-white">{value}</div>
          <div className="text-xs text-neutral-500">{label}</div>
        </div>
      </div>
    </Card>
  );
}

interface AttendeeStatsRowProps {
  upcomingCount: number;
  savedCount: number;
  followingCount: number;
  checkInsCount: number;
  isLoading?: boolean;
}

/**
 * AttendeeStatsRow
 *
 * Displays a row of 4 stat tiles for the attendee dashboard:
 * - Upcoming events
 * - Saved events
 * - Hosts following
 * - Check-ins this month
 */
export function AttendeeStatsRow({
  upcomingCount,
  savedCount,
  followingCount,
  checkInsCount,
  isLoading = false,
}: AttendeeStatsRowProps) {
  if (isLoading) {
    return (
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Card
            key={i}
            className="rounded-xl border border-white/10 bg-black/40 p-4"
          >
            <div className="flex items-center gap-3">
              <Skeleton className="w-10 h-10 rounded-lg bg-neutral-700" />
              <div>
                <Skeleton className="h-6 w-8 bg-neutral-700 mb-1" />
                <Skeleton className="h-3 w-16 bg-neutral-700" />
              </div>
            </div>
          </Card>
        ))}
      </section>
    );
  }

  return (
    <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <StatItem label="Upcoming" value={upcomingCount} icon={Calendar} />
      <StatItem label="Saved" value={savedCount} icon={Bookmark} />
      <StatItem label="Following" value={followingCount} icon={Users} />
      <StatItem label="Check-ins" value={checkInsCount} icon={MapPin} />
    </section>
  );
}

