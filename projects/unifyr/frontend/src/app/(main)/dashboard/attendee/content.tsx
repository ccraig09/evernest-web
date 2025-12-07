"use client";

import { useState } from "react";
import { useAuth } from "@/lib/auth-context";
import {
  UpcomingPlansSection,
  SavedEventsSection,
  AttendeeSummaryHeader,
  NextEventCard,
  AttendeeStatsRow,
  FeedToggle,
  type FeedTab,
} from "@/features/attendees";
import { useAttendeeRegistrations } from "@/features/attendees/hooks/use-attendee-registrations";
import { useEventsQuery } from "@/features/events";
import { AuthGuard } from "@/features/auth";

/**
 * AttendeeDashboardContent
 *
 * Client component that renders the new attendee dashboard with:
 * - Personalized greeting header
 * - Next event hero card
 * - Stats row
 * - Feed toggle (Upcoming/Saved)
 * - Horizontal reels-style event feed
 */
export function AttendeeDashboardContent() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<FeedTab>("upcoming");

  // Fetch registrations for stats and next event
  const {
    data: registrations,
    isLoading: registrationsLoading,
  } = useAttendeeRegistrations();

  // Fetch events for saved count (placeholder until saved API exists)
  const { data: eventsData, isLoading: eventsLoading } = useEventsQuery({
    limit: 10,
  });

  const isLoading = registrationsLoading || eventsLoading;

  // Calculate stats
  const upcomingRegistrations =
    registrations?.filter(
      (r) => r.rsvpStatus === "CONFIRMED" || r.rsvpStatus === "MAYBE"
    ) ?? [];
  const upcomingCount = upcomingRegistrations.length;
  // TODO: Replace with actual saved events count when API is available
  const savedCount = eventsData?.events?.length ?? 0;
  // TODO: Replace with actual following/check-in counts when API is available
  const followingCount = 0;
  const checkInsCount = 0;

  // Get the next upcoming event (sorted by date)
  const nextEvent = upcomingRegistrations.length > 0
    ? [...upcomingRegistrations].sort(
        (a, b) =>
          new Date(a.event.startDate).getTime() -
          new Date(b.event.startDate).getTime()
      )[0]
    : null;

  return (
    <AuthGuard allowedRoles="ATTENDEE">
      <div className="space-y-8 px-4 pt-6 md:px-6 lg:px-8 max-w-7xl mx-auto pb-20">
        {/* Header with greeting */}
        <AttendeeSummaryHeader userName={user?.name ?? "Guest"} />

        {/* Next Event Hero Card */}
        {nextEvent && <NextEventCard registration={nextEvent} />}

        {/* Stats Row */}
        <AttendeeStatsRow
          upcomingCount={upcomingCount}
          savedCount={savedCount}
          followingCount={followingCount}
          checkInsCount={checkInsCount}
          isLoading={isLoading}
        />

        {/* Feed Toggle */}
        <FeedToggle activeTab={activeTab} onChange={setActiveTab} />

        {/* Feed Content */}
        {activeTab === "upcoming" ? (
          <UpcomingPlansSection />
        ) : (
          <SavedEventsSection />
        )}
      </div>
    </AuthGuard>
  );
}
