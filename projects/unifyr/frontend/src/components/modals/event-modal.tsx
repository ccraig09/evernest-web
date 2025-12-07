"use client";

import { useState, useEffect } from "react";
import {
  X,
  MessageCircle,
  Clock,
  MapPin,
  DollarSign,
  CheckSquare,
  Plus,
} from "lucide-react";
import type { EventPreview } from "@/components/shared/event-card";

export interface EventModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  event?: EventPreview | null;
  onAddTodo?: (text: string, eventId?: string) => void;
}

// Mock AI-generated todo suggestions based on event type
const generateMockTodos = (eventName: string): string[] => {
  const baseTodos = [
    "Check dress code and plan outfit",
    "Confirm transportation to venue",
    "Review event schedule and lineup",
  ];
  
  if (eventName.toLowerCase().includes("food") || eventName.toLowerCase().includes("bazaar")) {
    return ["Bring cash for vendors", "Check dietary options available", "Arrive early for best selection"];
  }
  if (eventName.toLowerCase().includes("comedy") || eventName.toLowerCase().includes("laugh")) {
    return ["Book comedians and MC.", "Secure venue, sound system, and lighting.", "Promote event and sell tickets."];
  }
  if (eventName.toLowerCase().includes("music") || eventName.toLowerCase().includes("vibe")) {
    return ["Check venue capacity limits", "Prepare comfortable shoes for dancing", "Bring earplugs if needed"];
  }
  return baseTodos;
};

export function EventModal({ open, onOpenChange, event, onAddTodo }: EventModalProps) {
  const [suggestedTodos, setSuggestedTodos] = useState<string[]>([]);
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);

  useEffect(() => {
    if (open && event) {
      setLoadingSuggestions(true);
      // Simulate AI loading
      setTimeout(() => {
        setSuggestedTodos(generateMockTodos(event.name));
        setLoadingSuggestions(false);
      }, 800);
    }
  }, [open, event]);

  if (!open || !event) {
    return null;
  }

  // Format date and time
  const eventDate = new Date(event.startDate);
  const formattedDate = eventDate.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
  const formattedTime = eventDate.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="bg-neutral-900 w-full max-w-5xl h-[85vh] rounded-3xl overflow-hidden flex flex-col md:flex-row relative shadow-2xl border border-neutral-800">
        {/* Close Button */}
        <button
          onClick={() => onOpenChange(false)}
          className="absolute top-4 right-4 z-20 bg-black/50 text-white p-2 rounded-full hover:bg-white hover:text-black transition-colors"
        >
          <X size={20} />
        </button>

        {/* Left: Video Player */}
        <div className="w-full md:w-1/2 h-64 md:h-full relative bg-black flex-shrink-0">
          <video
            src={event.videoUrl}
            poster={event.posterUrl}
            controls
            autoPlay
            className="w-full h-full object-cover"
          />
          {/* Category Badge on Video */}
          <div className="absolute top-4 left-4 z-10">
            <span className="bg-primary text-black text-xs font-bold px-3 py-1 rounded-full shadow-lg">
              {event.category}
            </span>
          </div>
        </div>

        {/* Right: Details - Scrollable */}
        <div className="w-full md:w-1/2 flex flex-col h-full overflow-hidden">
          <div className="flex-1 overflow-y-auto p-6 md:p-8">
            {/* Title */}
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
              {event.name}
            </h2>

            {/* Host Card */}
            <div className="flex items-center justify-between bg-neutral-800/50 p-4 rounded-2xl mb-6 border border-neutral-800">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-neutral-700 overflow-hidden border border-neutral-600 flex-shrink-0">
                  {event.hostAvatar ? (
                    <img
                      src={event.hostAvatar}
                      alt={event.host}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-lg font-bold text-white">
                      {event.host.charAt(0).toUpperCase()}
                    </div>
                  )}
                </div>
                <div>
                  <div className="text-white font-bold">{event.host}</div>
                  <div className="text-neutral-400 text-xs">Host</div>
                </div>
              </div>
              <button className="flex items-center gap-2 bg-white text-black px-4 py-2 rounded-full font-bold text-sm hover:bg-gray-200 transition-colors flex-shrink-0">
                <MessageCircle size={16} />
                Chat
              </button>
            </div>

            {/* Info List with Icon Boxes */}
            <div className="space-y-5 mb-8">
              {/* When */}
              <div className="flex items-start gap-4">
                <div className="bg-neutral-800 p-3 rounded-xl text-primary flex-shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">When</h4>
                  <p className="text-neutral-400 text-sm">{formattedDate}</p>
                  <p className="text-neutral-400 text-sm">{formattedTime}</p>
                </div>
              </div>

              {/* Where */}
              <div className="flex items-start gap-4">
                <div className="bg-neutral-800 p-3 rounded-xl text-primary flex-shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Where</h4>
                  <p className="text-neutral-400 text-sm">{event.location}</p>
                  {event.distanceLabel && (
                    <p className="text-neutral-500 text-xs">{event.distanceLabel} away</p>
                  )}
                </div>
              </div>

              {/* Price */}
              <div className="flex items-start gap-4">
                <div className="bg-neutral-800 p-3 rounded-xl text-primary flex-shrink-0">
                  <DollarSign size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Price</h4>
                  <p className="text-neutral-400 text-sm">$25</p>
                </div>
              </div>
            </div>

            {/* About Section */}
            <div className="mb-8">
              <h3 className="text-white font-bold mb-2">About this event</h3>
              <p className="text-neutral-400 leading-relaxed text-sm">
                Experience an unforgettable evening at {event.name}. Join{" "}
                {event.attendees?.toLocaleString() || "hundreds"} of attendees for this
                amazing {event.category.toLowerCase()} event hosted by {event.host}.
              </p>
            </div>

            {/* AI Planning Section */}
            <div className="mb-6 bg-neutral-800/30 p-4 rounded-xl border border-neutral-800">
              <div className="flex items-center gap-2 mb-3">
                <CheckSquare size={18} className="text-neon-blue" />
                <h3 className="text-white font-bold">Plan your attendance</h3>
              </div>
              {loadingSuggestions ? (
                <div className="text-neutral-500 text-sm animate-pulse">
                  AI is generating planning tasks...
                </div>
              ) : (
                <div className="space-y-2">
                  {suggestedTodos.map((todo, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between text-sm group p-2 rounded hover:bg-neutral-800 transition-colors"
                    >
                      <span className="text-neutral-300">{todo}</span>
                      <button
                        onClick={() => onAddTodo?.(todo, event.id)}
                        className="text-primary hover:text-white p-1 rounded hover:bg-neutral-700 opacity-0 group-hover:opacity-100 transition-all flex-shrink-0"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Get Tickets Button - Fixed at bottom */}
          <div className="p-6 pt-0 flex-shrink-0">
            <button className="w-full bg-primary text-black font-bold py-4 rounded-xl hover:bg-[#ffe066] transition-colors text-lg shadow-lg flex items-center justify-center gap-2">
              Get Tickets
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
