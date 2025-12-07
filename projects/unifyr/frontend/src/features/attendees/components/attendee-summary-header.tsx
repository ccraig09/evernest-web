"use client";

import { Badge } from "@/components/ui/badge";

interface AttendeeSummaryHeaderProps {
  userName: string;
}

/**
 * AttendeeSummaryHeader
 *
 * Displays a personalized greeting and role badge for the attendee dashboard.
 */
export function AttendeeSummaryHeader({ userName }: AttendeeSummaryHeaderProps) {
  // Extract first name for personalized greeting
  const firstName = userName.split(" ")[0] || "there";

  return (
    <header className="space-y-2">
      <h1 className="text-3xl md:text-4xl font-semibold text-white">
        Hey {firstName}, here&apos;s your week
      </h1>
      <div className="flex items-center gap-2">
        <Badge
          variant="outline"
          className="bg-neutral-900 border-neutral-700 text-neutral-400 text-xs px-2.5 py-0.5 rounded-full"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-teal-400 mr-1.5 inline-block" />
          Attendee
        </Badge>
      </div>
    </header>
  );
}

