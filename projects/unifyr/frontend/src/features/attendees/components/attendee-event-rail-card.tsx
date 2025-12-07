"use client";

import Image from "next/image";
import { Calendar, Heart } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export type AttendeeEventStatus = "Confirmed" | "Maybe" | "Saved";

interface AttendeeEventRailCardProps {
  id: string;
  title: string;
  date: string;
  time: string;
  host: string;
  thumbnailUrl?: string;
  status: AttendeeEventStatus;
  onClick?: (id: string) => void;
}

/**
 * AttendeeEventRailCard
 *
 * Tall card for the reels-style horizontal feed.
 * Shows event thumbnail, title, date/time, host, and status badge.
 */
export function AttendeeEventRailCard({
  id,
  title,
  date,
  time,
  host,
  thumbnailUrl,
  status,
  onClick,
}: AttendeeEventRailCardProps) {
  const isSaved = status === "Saved";
  const isMaybe = status === "Maybe";

  return (
    <div
      onClick={() => onClick?.(id)}
      className={cn(
        "min-w-[160px] w-[160px] h-[280px] bg-neutral-900 rounded-xl relative overflow-hidden flex-shrink-0",
        "border border-white/10 group cursor-pointer",
        "hover:border-white/20 transition-all duration-300 hover:scale-[1.02]",
        "shadow-sm hover:shadow-xl snap-start"
      )}
    >
      {/* Thumbnail */}
      <div className="w-full h-[65%] bg-neutral-800 overflow-hidden relative">
        {thumbnailUrl ? (
          <Image
            src={thumbnailUrl}
            alt={title}
            fill
            className="object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-300"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-neutral-700 to-neutral-800 flex items-center justify-center">
            <Calendar className="w-8 h-8 text-neutral-600" />
          </div>
        )}
      </div>

      {/* Status Badge */}
      <div className="absolute top-2 right-2">
        {isSaved ? (
          <div className="bg-black/60 backdrop-blur-md p-1.5 rounded-full text-red-500 shadow-sm">
            <Heart size={14} fill="currentColor" />
          </div>
        ) : (
          <Badge
            className={cn(
              "px-2 py-1 text-[10px] font-bold uppercase tracking-wider shadow-sm backdrop-blur-sm",
              isMaybe
                ? "bg-yellow-500/90 text-black hover:bg-yellow-500/90"
                : "bg-green-500/90 text-black hover:bg-green-500/90"
            )}
          >
            {isMaybe ? "Maybe" : "Confirmed"}
          </Badge>
        )}
      </div>

      {/* Content Overlay */}
      <div className="absolute bottom-0 left-0 right-0 pt-16 pb-3 px-3 bg-gradient-to-t from-neutral-950 via-neutral-900/95 to-transparent flex flex-col justify-end h-full pointer-events-none">
        <h3 className="text-sm font-bold text-white leading-tight mb-1 line-clamp-2 group-hover:text-primary transition-colors">
          {title}
        </h3>
        <div className="flex items-center gap-1 text-[10px] text-neutral-300 mb-1">
          <Calendar size={10} className="text-neutral-500" />
          <span>
            {date} • {time}
          </span>
        </div>
        <div className="text-[10px] text-neutral-500 truncate border-t border-white/5 pt-1.5 mt-1">
          by <span className="text-neutral-400">{host}</span>
        </div>
      </div>
    </div>
  );
}

