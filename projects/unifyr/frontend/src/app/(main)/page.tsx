"use client";

import {
  GuestBanner,
  TopPicksSection,
  DiscoverSection,
} from "@/features/events";

/**
 * Home Page
 *
 * The main landing page for event discovery.
 * Uses feature components to keep the page thin and focused on composition.
 */
export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6">
      {/* Guest Banner - shown when not logged in */}
      <GuestBanner />

      {/* Pick Six / Top Picks Section */}
      <TopPicksSection />

      {/* Discover Section */}
      <DiscoverSection />
    </div>
  );
}

