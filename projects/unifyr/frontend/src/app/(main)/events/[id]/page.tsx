import { notFound } from "next/navigation";
import { getEventById } from "@/lib/api/events";
import { VideoPlayer } from "@/components/shared/video-player";
import { Badge } from "@/components/ui/badge";
import { EventActions } from "@/components/shared/event-actions";

interface EventDetailPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: EventDetailPageProps) {
  const { id } = await params;
  const event = await getEventById(id);
  return {
    title: event ? `${event.name} | Unifyr` : "Event not found",
  };
}

export default async function EventDetailPage({ params }: EventDetailPageProps) {
  const { id } = await params;
  const event = await getEventById(id);

  if (!event) {
    notFound();
  }

  // Get first image from imageUrls array as poster
  const posterUrl = event.imageUrls?.[0];

  return (
    <div className="space-y-8">
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-4">
          <VideoPlayer
            src={event.videoUrl ?? ""}
            poster={posterUrl}
            className="h-[400px]"
          />
          <div className="flex gap-2">
            <Badge className="rounded-full bg-primary/20 text-primary">
              {event.status}
            </Badge>
            {event.isFamilyFriendly && (
              <Badge className="rounded-full bg-white/10 text-xs text-slate-200">
                Family Friendly
              </Badge>
            )}
          </div>
          <h1 className="text-4xl font-semibold text-white">{event.name}</h1>
          <p className="text-slate-300">{event.description}</p>
        </div>

        <div className="space-y-4 rounded-3xl border border-white/10 bg-black/30 p-6 text-white">
          <h2 className="text-2xl font-semibold">Logistics snapshot</h2>
          <ul className="space-y-3 text-sm text-slate-200">
            <li>
              <span className="font-semibold text-white">Where:</span>{" "}
              {event.location}, {event.city}, {event.state}
            </li>
            <li>
              <span className="font-semibold text-white">Host:</span>{" "}
              {event.host.name}
            </li>
            <li>
              <span className="font-semibold text-white">
                Expected Attendance:
              </span>{" "}
              {event.expectedAttendance?.toLocaleString() ?? "TBD"}
            </li>
            {event.attendeeCount !== undefined && (
              <li>
                <span className="font-semibold text-white">Registered:</span>{" "}
                {event.attendeeCount.toLocaleString()}
              </li>
            )}
          </ul>
          <EventActions eventId={event.id} eventName={event.name} />
        </div>
      </div>
    </div>
  );
}

