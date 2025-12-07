import {
  ApplicationStatsCards,
  RecommendedEventsSection,
} from "@/features/vendors";

export const metadata = {
  title: "Vendor dashboard | Unifyr",
};

/**
 * Vendor Dashboard Page
 *
 * Shows the vendor's application stats and recommended events.
 * Uses feature components to keep the page thin and focused on layout.
 */
export default function VendorDashboardPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <p className="text-xs uppercase tracking-[0.4em] text-slate-400">
          Vendor HQ
        </p>
        <h1 className="text-4xl font-semibold text-white">Applications + gigs</h1>
      </header>

      <ApplicationStatsCards />

      <RecommendedEventsSection />
    </div>
  );
}

