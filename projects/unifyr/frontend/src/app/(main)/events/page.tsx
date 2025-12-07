import { EventCard } from "@/components/shared/event-card";
import { NoEventsEmpty } from "@/components/shared/empty-state";
import { getEvents } from "@/lib/api/events";

export const metadata = {
  title: "Discover events | Unifyr",
};

export default async function EventsPage() {
  const { events } = await getEvents();

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 space-y-8">
      <header className="space-y-3">
        <p className="text-xs uppercase tracking-[0.4em] text-neutral-400">
          Explore
        </p>
        <h1 className="text-4xl font-semibold text-white">All events</h1>
        <p className="max-w-2xl text-sm text-neutral-400">
          Discover amazing events happening near you. Filter by category, date, or location to find your next adventure.
        </p>
      </header>

      {events.length > 0 ? (
        <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </section>
      ) : (
        <NoEventsEmpty />
      )}
    </div>
  );
}

