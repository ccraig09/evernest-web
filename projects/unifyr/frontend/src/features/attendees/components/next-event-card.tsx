"use client";

import { useRouter } from "next/navigation";
import { Calendar, Clock, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { showComingSoonToast } from "@/lib/toast";
import type { Registration } from "@/lib/api/registrations";

interface NextEventCardProps {
  registration: Registration;
}

/**
 * NextEventCard
 *
 * Prominent card displaying the user's next upcoming event
 * with countdown badge and quick actions.
 */
export function NextEventCard({ registration }: NextEventCardProps) {
  const router = useRouter();
  const { event, rsvpStatus } = registration;

  // Calculate days until event
  const eventDate = new Date(event.startDate);
  const today = new Date();
  const diffTime = eventDate.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  // Format countdown text
  const countdownText =
    diffDays === 0
      ? "Today"
      : diffDays === 1
      ? "Tomorrow"
      : diffDays < 0
      ? "Past"
      : `In ${diffDays} days`;

  // Format time
  const formattedTime = new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(eventDate);

  const handleViewTicket = () => {
    router.push(`/events/${event.id}`);
  };

  const handleAddToCalendar = () => {
    showComingSoonToast("Add to calendar");
  };

  return (
    <Card className="rounded-3xl border border-white/10 bg-black/40 p-4 md:p-6 relative overflow-hidden group">
      <div className="flex flex-col md:flex-row gap-4 md:gap-6 items-start md:items-center relative z-10">
        {/* Thumbnail placeholder */}
        <div className="w-full md:w-32 h-32 rounded-xl bg-neutral-800 overflow-hidden flex-shrink-0 shadow-lg">
          <div className="w-full h-full bg-gradient-to-br from-neutral-700 to-neutral-800 flex items-center justify-center">
            <Calendar className="w-10 h-10 text-neutral-600" />
          </div>
        </div>

        {/* Event Info */}
        <div className="flex-1 w-full">
          <div className="flex items-center flex-wrap gap-2 mb-2">
            <Badge className="bg-primary text-black text-xs font-bold px-2.5 py-0.5 rounded-full shadow-[0_0_10px_rgba(250,204,21,0.3)]">
              {countdownText}
            </Badge>
            <span className="text-neutral-500 text-xs flex items-center gap-1">
              <Clock size={12} /> {formattedTime}
            </span>
            {rsvpStatus === "MAYBE" && (
              <Badge
                variant="outline"
                className="bg-yellow-500/20 border-yellow-500/50 text-yellow-400 text-xs"
              >
                Maybe attending
              </Badge>
            )}
          </div>

          <h2 className="text-xl md:text-2xl font-bold text-white mb-1 line-clamp-1">
            {event.name}
          </h2>

          <div className="text-neutral-400 text-sm mb-4 flex items-center gap-2">
            <MapPin size={14} /> {event.location}
          </div>

          <div className="flex flex-wrap gap-3">
            <Button
              onClick={handleViewTicket}
              className="bg-primary hover:bg-primary/90 text-black font-bold py-2 px-6 rounded-lg text-sm transition-colors shadow-lg hover:shadow-primary/20"
            >
              View Ticket
            </Button>
            <Button
              variant="outline"
              onClick={handleAddToCalendar}
              className="border-neutral-700 hover:border-neutral-500 text-white py-2 px-4 rounded-lg text-sm transition-colors"
            >
              <Calendar size={16} className="mr-2" /> Add to Calendar
            </Button>
          </div>
        </div>
      </div>

      {/* Background glow effect */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-[100px] pointer-events-none" />
    </Card>
  );
}

