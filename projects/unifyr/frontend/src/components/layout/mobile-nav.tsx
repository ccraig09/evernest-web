"use client";

import { CheckSquare, Flame, Plus, Search, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { showComingSoonToast } from "@/lib/toast";

export type MobileNavItem = "home" | "search" | "planner" | "profile";

export interface MobileNavProps {
  activeItem?: MobileNavItem;
  onSelectItem?: (item: MobileNavItem) => void;
  onCreateClick?: () => void;
  onPlannerClick?: () => void;
}

const navItems: { id: MobileNavItem; label: string; icon: typeof Flame }[] = [
  { id: "home", label: "Feed", icon: Flame },
  { id: "search", label: "Search", icon: Search },
  { id: "planner", label: "Plan", icon: CheckSquare },
  { id: "profile", label: "Profile", icon: UserRound },
];

export function MobileNav({
  activeItem = "home",
  onSelectItem,
  onCreateClick,
  onPlannerClick,
}: MobileNavProps) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between rounded-t-3xl border-t border-border/60 bg-black/90 px-6 py-4 backdrop-blur-2xl md:hidden">
      {navItems.map(({ id, label, icon: Icon }) => {
        const isActive = id === activeItem;
        const isPlanner = id === "planner";
        const isSearch = id === "search";
        const isProfile = id === "profile";
        return (
          <button
            key={id}
            type="button"
            onClick={() => {
              if (isPlanner) {
                onPlannerClick?.();
              } else if (isSearch) {
                showComingSoonToast("Search");
              } else if (isProfile) {
                showComingSoonToast("Profile");
              }
              onSelectItem?.(id);
            }}
            className={cn(
              "flex flex-col items-center gap-1 text-xs font-semibold",
              isActive ? "text-primary" : "text-slate-400"
            )}
          >
            <Icon className="h-5 w-5" />
            {label}
          </button>
        );
      })}

      <Button
        size="icon"
        className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary text-slate-900 shadow-[0_8px_35px_rgba(250,204,21,0.5)]"
        onClick={onCreateClick}
      >
        <Plus className="h-5 w-5" />
      </Button>
    </nav>
  );
}
