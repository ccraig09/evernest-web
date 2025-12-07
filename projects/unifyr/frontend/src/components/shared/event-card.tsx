"use client";

import { useRef, useState } from "react";
import {
  Bookmark,
  Calendar,
  MapPin,
  Play,
  Share2,
  Users,
  Volume2,
  VolumeX,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { showComingSoonToast } from "@/lib/toast";

export interface EventPreview {
  id: string;
  name: string;
  location: string;
  startDate: string;
  category: string;
  /** Host can be a string (mock data) or an object with name (API response) */
  host: string | { name: string };
  hostAvatar?: string;
  attendees?: number;
  distanceLabel?: string;
  isPromoted?: boolean;
  videoUrl: string;
  posterUrl?: string;
}

export interface EventCardProps {
  event: EventPreview;
  variant?: "grid" | "featured";
  onOpen?: (eventId: string) => void;
  onSave?: (eventId: string) => void;
  onShare?: (eventId: string) => void;
}

export function EventCard({
  event,
  variant = "grid",
  onOpen,
  onSave,
  onShare,
}: EventCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  // Style configurations matching Lab Studio reference
  // Featured: Fixed width for horizontal scroll (Pick Six)
  // Grid: Responsive aspect ratio (9:16) for grid layout
  const containerClasses =
    variant === "featured"
      ? "min-w-[260px] w-[260px] h-[380px] relative rounded-2xl overflow-hidden group cursor-pointer shrink-0 snap-start border border-neutral-800"
      : "relative w-full aspect-[9/16] rounded-2xl overflow-hidden group cursor-pointer shadow-lg border border-neutral-800 bg-neutral-900";

  const handleMouseEnter = () => {
    setIsHovering(true);
    if (videoRef.current) {
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch((error) => {
          // Auto-play was prevented
          console.log("Auto-play prevented:", error);
        });
      }
    }
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsMuted(!isMuted);
  };

  // Normalize host to a string (handles both string and object shapes, plus empty/null)
  const hostName =
    (typeof event.host === "string"
      ? event.host
      : event.host?.name) || "Host";

  // Format date for display
  const formattedDate = new Intl.DateTimeFormat("en", {
    weekday: "short",
    month: "short",
    day: "numeric",
  }).format(new Date(event.startDate));

  return (
    <div
      className={containerClasses}
      onClick={() => onOpen?.(event.id)}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Media Layer */}
      <div className="absolute inset-0 w-full h-full bg-neutral-900">
        {/* Thumbnail Image - visible when not hovering */}
        <img
          src={event.posterUrl || "/placeholder-event.jpg"}
          alt={event.name}
          className={cn(
            "absolute inset-0 w-full h-full object-cover transition-opacity duration-500",
            isHovering ? "opacity-0" : "opacity-100"
          )}
        />
        {/* Video - visible on hover */}
        <video
          ref={videoRef}
          src={event.videoUrl}
          muted={isMuted}
          playsInline
          loop
          className={cn(
            "absolute inset-0 w-full h-full object-cover transition-opacity duration-300",
            isHovering ? "opacity-100" : "opacity-0"
          )}
        />
      </div>

      {/* Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/90" />

      {/* Top Controls - Visible on Hover */}
      {isHovering && (
        <div className="absolute top-3 right-3 z-30 flex items-center gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              if (onSave) {
                onSave(event.id);
              } else {
                showComingSoonToast("Save event");
              }
            }}
            className="bg-black/50 p-2 rounded-full text-white hover:bg-black/70 backdrop-blur-md transition-all"
            title="Save event"
          >
            <Bookmark size={16} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              if (onShare) {
                onShare(event.id);
              } else {
                showComingSoonToast("Share event");
              }
            }}
            className="bg-black/50 p-2 rounded-full text-white hover:bg-black/70 backdrop-blur-md transition-all"
            title="Share event"
          >
            <Share2 size={16} />
          </button>
          <button
            onClick={toggleMute}
            className="bg-black/50 p-2 rounded-full text-white hover:bg-black/70 backdrop-blur-md transition-all"
            title={isMuted ? "Unmute" : "Mute"}
          >
            {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>
        </div>
      )}

      {/* Promoted Badge - Blue, hidden on hover */}
      {event.isPromoted && !isHovering && (
        <div className="absolute top-3 left-3 bg-neon-blue text-white text-[10px] font-bold px-2 py-1 rounded z-20 uppercase tracking-wide">
          Promoted
        </div>
      )}

      {/* Play Icon - visible when not hovering */}
      {!isHovering && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white/80">
          <Play size={40} fill="currentColor" className="opacity-50" />
        </div>
      )}

      {/* Content Container - Bottom Overlay */}
      <div className="absolute inset-x-0 bottom-0 p-4 z-20 flex flex-col justify-end">
        {/* Host Info - slides up on hover */}
        <div className="flex items-center gap-2 mb-2 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
          <div className="w-6 h-6 rounded-full border border-white overflow-hidden bg-neutral-700">
            {event.hostAvatar ? (
              <img
                src={event.hostAvatar}
                alt={hostName}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-[10px] text-white font-bold">
                {hostName.charAt(0).toUpperCase()}
              </div>
            )}
          </div>
          <span className="text-white/90 font-medium text-xs drop-shadow-md truncate max-w-[150px]">
            {hostName}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-white font-bold leading-tight drop-shadow-lg mb-2 line-clamp-2 group-hover:line-clamp-none transition-all">
          {event.name}
        </h3>

        {/* Quick Stats Grid - appears on hover */}
        <div
          className={cn(
            "grid grid-cols-2 gap-1 text-[11px] text-neutral-300 transition-all duration-300",
            isHovering
              ? "opacity-100 max-h-20"
              : "opacity-0 max-h-0 overflow-hidden"
          )}
        >
          <div className="flex items-center gap-1">
            <Calendar size={12} className="text-primary" />
            <span>{formattedDate}</span>
          </div>
          <div className="flex items-center gap-1">
            <MapPin size={12} className="text-primary" />
            <span>{event.distanceLabel || event.location}</span>
          </div>
          {event.attendees && (
            <div className="flex items-center gap-1 col-span-2">
              <Users size={12} className="text-primary" />
              <span>{event.attendees} attending</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
