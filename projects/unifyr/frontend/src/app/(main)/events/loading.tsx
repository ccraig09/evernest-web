import { EventCardGridSkeleton } from "@/components/shared/event-card-skeleton";
import { Skeleton } from "@/components/ui/skeleton";

export default function EventsLoading() {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 space-y-8">
      {/* Header */}
      <header className="space-y-3">
        <Skeleton className="h-3 w-16 bg-neutral-800" />
        <Skeleton className="h-10 w-48 bg-neutral-800" />
        <Skeleton className="h-4 w-96 max-w-full bg-neutral-800" />
      </header>

      {/* Grid */}
      <EventCardGridSkeleton count={9} />
    </div>
  );
}

