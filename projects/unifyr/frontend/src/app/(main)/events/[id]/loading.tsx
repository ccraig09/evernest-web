import { Skeleton } from "@/components/ui/skeleton";

export default function EventDetailLoading() {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 space-y-8">
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Video Player Skeleton */}
        <div className="space-y-4">
          <Skeleton className="h-[400px] w-full rounded-3xl bg-neutral-800" />
          <div className="flex gap-2">
            <Skeleton className="h-6 w-20 rounded-full bg-neutral-800" />
            <Skeleton className="h-6 w-28 rounded-full bg-neutral-800" />
          </div>
          <Skeleton className="h-10 w-3/4 bg-neutral-800" />
          <Skeleton className="h-4 w-full bg-neutral-800" />
          <Skeleton className="h-4 w-2/3 bg-neutral-800" />
        </div>

        {/* Logistics Panel Skeleton */}
        <div className="space-y-4 rounded-3xl border border-neutral-800 bg-neutral-900/50 p-6">
          <Skeleton className="h-8 w-48 bg-neutral-800" />
          <div className="space-y-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="flex gap-2">
                <Skeleton className="h-4 w-16 bg-neutral-800" />
                <Skeleton className="h-4 w-32 bg-neutral-800" />
              </div>
            ))}
          </div>
          <div className="pt-4 space-y-3">
            <Skeleton className="h-12 w-full rounded-xl bg-neutral-800" />
            <Skeleton className="h-12 w-full rounded-xl bg-neutral-800" />
          </div>
        </div>
      </div>
    </div>
  );
}

