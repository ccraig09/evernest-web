"use client";

import { cn } from "@/lib/utils";

export type FeedTab = "upcoming" | "saved";

interface FeedToggleProps {
  activeTab: FeedTab;
  onChange: (tab: FeedTab) => void;
}

/**
 * FeedToggle
 *
 * Pill toggle for switching between Upcoming and Saved feeds.
 */
export function FeedToggle({ activeTab, onChange }: FeedToggleProps) {
  return (
    <div className="mb-6">
      <div className="flex items-center gap-2 mb-2">
        <button
          onClick={() => onChange("upcoming")}
          className={cn(
            "px-6 py-2 rounded-full text-sm font-bold transition-all duration-200",
            activeTab === "upcoming"
              ? "bg-primary text-black shadow-lg shadow-primary/20 scale-105"
              : "bg-neutral-900 border border-white/10 text-white hover:border-white/20"
          )}
        >
          Upcoming
        </button>
        <button
          onClick={() => onChange("saved")}
          className={cn(
            "px-6 py-2 rounded-full text-sm font-bold transition-all duration-200",
            activeTab === "saved"
              ? "bg-primary text-black shadow-lg shadow-primary/20 scale-105"
              : "bg-neutral-900 border border-white/10 text-white hover:border-white/20"
          )}
        >
          Saved
        </button>
      </div>
      <p className="text-neutral-500 text-sm pl-1">
        {activeTab === "upcoming"
          ? "Upcoming events you're going to"
          : "Events you've bookmarked for later"}
      </p>
    </div>
  );
}

