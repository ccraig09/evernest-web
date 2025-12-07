import { HostStatsCards, HostEventsSection } from "@/features/events";

export const metadata = {
  title: "Host dashboard | Unifyr",
};

/**
 * Host Dashboard Page
 *
 * Shows the host's performance stats and upcoming events.
 * Uses feature components to keep the page thin and focused on layout.
 */
export default function HostDashboardPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <p className="text-xs uppercase tracking-[0.4em] text-slate-400">
          Host intelligence
        </p>
        <h1 className="text-4xl font-semibold text-white">Your performance</h1>
      </header>

      <HostStatsCards />

      <HostEventsSection />
    </div>
  );
}

