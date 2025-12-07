"use client";

import { useState } from "react";
import {
  RefreshCw,
  Calendar,
  MapPin,
  Tag,
  DollarSign,
  SlidersHorizontal,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { EventCard, type EventPreview } from "@/components/shared/event-card";
import { showComingSoonToast } from "@/lib/toast";

const timeFilters = ["Tonight", "This Week", "Next Week"];

export interface TopPicksRailProps {
  events: EventPreview[];
  onSelectEvent?: (eventId: string) => void;
  onRefresh?: () => void;
}

export function TopPicksRail({
  events,
  onSelectEvent,
  onRefresh,
}: TopPicksRailProps) {
  const [activeTimeFilter, setActiveTimeFilter] = useState(0);

  return (
    <div className="w-full mb-10">
      {/* Header Row */}
      <div className="flex items-center justify-between mb-6 px-4">
        <h2 className="text-xl font-bold text-white">Pick Six</h2>
        <button
          onClick={onRefresh}
          className="flex items-center gap-2 text-sm text-neutral-400 hover:text-white transition-colors"
        >
          <RefreshCw size={14} />
          Refresh mix
        </button>
      </div>

      {/* Time Filter Pills */}
      <div className="flex items-center gap-2 px-4 mb-6 overflow-x-auto pb-2 scrollbar-hide">
        {timeFilters.map((filter, idx) => (
          <button
            key={filter}
            onClick={() => {
              setActiveTimeFilter(idx);
              if (idx !== 0) {
                showComingSoonToast("Time filtering");
              }
            }}
            className={cn(
              "px-4 py-1.5 rounded-full text-sm font-bold whitespace-nowrap transition-colors",
              activeTimeFilter === idx
                ? "bg-primary text-black"
                : "bg-neutral-900 text-white border border-neutral-800 hover:border-neutral-600"
            )}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Horizontal Scroll Container */}
      <div className="flex gap-4 overflow-x-auto px-4 pb-8 snap-x scrollbar-thin scrollbar-thumb-neutral-800 scrollbar-track-transparent">
        {events.length > 0 ? (
          events.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              variant="featured"
              onOpen={onSelectEvent}
            />
          ))
        ) : (
          <div className="w-full min-h-[300px] flex flex-col items-center justify-center text-center">
            <Calendar className="w-12 h-12 text-neutral-600 mb-4" />
            <p className="text-neutral-400 font-medium">No events found</p>
            <p className="text-neutral-500 text-sm">
              Check back later for new events
            </p>
          </div>
        )}
      </div>

      {/* Bottom Filter Bar */}
      <div className="border-t border-neutral-800 pt-4 px-4 mt-2 flex flex-wrap gap-6">
        <button
          onClick={() => showComingSoonToast("Date filter")}
          className="flex items-center gap-2 text-white text-sm font-medium hover:text-primary transition-colors"
        >
          <Calendar size={16} />
          Date
        </button>
        <button
          onClick={() => showComingSoonToast("Distance filter")}
          className="flex items-center gap-2 text-white text-sm font-medium hover:text-primary transition-colors"
        >
          <MapPin size={16} />
          Distance
          <span className="bg-neutral-800 text-xs px-1.5 py-0.5 rounded text-neutral-300">
            25 mi
          </span>
        </button>
        <button
          onClick={() => showComingSoonToast("Category filter")}
          className="flex items-center gap-2 text-white text-sm font-medium hover:text-primary transition-colors"
        >
          <Tag size={16} />
          Category
        </button>
        <button
          onClick={() => showComingSoonToast("Price filter")}
          className="flex items-center gap-2 text-white text-sm font-medium hover:text-primary transition-colors"
        >
          <DollarSign size={16} />
          Price
        </button>
        <button
          onClick={() => showComingSoonToast("Accessibility filter")}
          className="flex items-center gap-2 text-white text-sm font-medium hover:text-primary transition-colors ml-auto"
        >
          <SlidersHorizontal size={16} />
          Accessibility
        </button>
      </div>
    </div>
  );
}
