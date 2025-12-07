"use client";

import type { ComponentType } from "react";
import {
  Crown,
  Flame,
  Gamepad2,
  Heart,
  Mic2,
  MoreHorizontal,
  Music,
  Smile,
  Trophy,
  Tv,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { showComingSoonToast } from "@/lib/toast";

export type FeedCategory =
  | "ALL"
  | "SINGING_DANCING"
  | "COMEDY"
  | "SPORTS"
  | "ANIME_COMICS"
  | "RELATIONSHIP"
  | "SHOWS"
  | "LIPSYNC";

const categoryOptions: {
  id: FeedCategory;
  label: string;
  icon: ComponentType<{ className?: string; size?: number }>;
}[] = [
  { id: "SINGING_DANCING", label: "Singing & Dancing", icon: Music },
  { id: "COMEDY", label: "Comedy", icon: Smile },
  { id: "SPORTS", label: "Sports", icon: Trophy },
  { id: "ANIME_COMICS", label: "Anime & Comics", icon: Gamepad2 },
  { id: "RELATIONSHIP", label: "Relationship", icon: Heart },
  { id: "SHOWS", label: "Shows", icon: Tv },
  { id: "LIPSYNC", label: "Lipsync", icon: Mic2 },
];

export interface AppSidebarProps {
  activeCategory?: FeedCategory;
  onSelectCategory?: (category: FeedCategory) => void;
  className?: string;
}

export function AppSidebar({
  activeCategory = "ALL",
  onSelectCategory,
  className,
}: AppSidebarProps) {
  return (
    <aside
      className={cn(
        "w-64 hidden md:flex flex-col h-screen fixed left-0 top-0 bg-black border-r border-neutral-800 pt-20 pb-4 overflow-y-auto z-10",
        className
      )}
    >
      {/* All Events Button */}
      <div className="px-4 mb-6">
        <button
          type="button"
          onClick={() => onSelectCategory?.("ALL")}
          className={cn(
            "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors",
            activeCategory === "ALL"
              ? "bg-primary text-black font-bold"
              : "text-neutral-400 hover:bg-neutral-900"
          )}
        >
          <Flame size={20} />
          All Events
        </button>
      </div>

      {/* Category Options */}
      <div className="px-4 space-y-1">
        {categoryOptions.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelectCategory?.(item.id)}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-sm font-medium",
              activeCategory === item.id
                ? "bg-neutral-800 text-white"
                : "text-neutral-400 hover:bg-neutral-900 hover:text-white"
            )}
          >
            <item.icon size={18} />
            {item.label}
          </button>
        ))}

        {/* More Button */}
        <button
          type="button"
          onClick={() => showComingSoonToast("More categories")}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-neutral-400 hover:bg-neutral-900 hover:text-white transition-colors text-sm font-medium"
        >
          <MoreHorizontal size={18} />
          More
        </button>
      </div>

      {/* Sponsored Section */}
      <div className="mt-8 px-6">
        <div className="flex items-center gap-2 text-neon-blue font-bold mb-4">
          <Crown size={18} />
          <span>Sponsored</span>
        </div>
        <div className="p-4 rounded-xl bg-neutral-900 border border-neutral-800">
          <h4 className="text-white font-semibold mb-1">
            Discover trending events in your area
          </h4>
          <p className="text-xs text-neutral-500">Boost your reach today.</p>
        </div>
      </div>
    </aside>
  );
}
