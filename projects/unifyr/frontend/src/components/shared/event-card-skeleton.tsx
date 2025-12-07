"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export interface EventCardSkeletonProps {
  variant?: "grid" | "featured";
}

export function EventCardSkeleton({ variant = "grid" }: EventCardSkeletonProps) {
  const containerClasses = variant === "featured"
    ? "min-w-[260px] w-[260px] h-[380px] relative rounded-2xl overflow-hidden shrink-0 snap-start border border-neutral-800"
    : "relative w-full aspect-[9/16] rounded-2xl overflow-hidden border border-neutral-800";

  return (
    <div className={cn(containerClasses, "bg-neutral-900")}>
      {/* Video/Image placeholder */}
      <Skeleton className="absolute inset-0 w-full h-full bg-neutral-800" />
      
      {/* Badge placeholder */}
      <Skeleton className="absolute top-3 left-3 h-5 w-20 rounded bg-neutral-700" />
      
      {/* Content at bottom */}
      <div className="absolute inset-x-0 bottom-0 p-4 z-20 space-y-3">
        {/* Host avatar and name */}
        <div className="flex items-center gap-2">
          <Skeleton className="w-6 h-6 rounded-full bg-neutral-700" />
          <Skeleton className="h-3 w-24 bg-neutral-700" />
        </div>
        
        {/* Title */}
        <Skeleton className="h-5 w-3/4 bg-neutral-700" />
        <Skeleton className="h-5 w-1/2 bg-neutral-700" />
      </div>
    </div>
  );
}

export function EventCardGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <EventCardSkeleton key={i} variant="grid" />
      ))}
    </div>
  );
}

export function TopPicksRailSkeleton() {
  return (
    <div className="w-full mb-10">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 px-4">
        <Skeleton className="h-6 w-24 bg-neutral-800" />
        <Skeleton className="h-4 w-20 bg-neutral-800" />
      </div>

      {/* Filter pills */}
      <div className="flex items-center gap-2 px-4 mb-6">
        <Skeleton className="h-8 w-20 rounded-full bg-neutral-800" />
        <Skeleton className="h-8 w-24 rounded-full bg-neutral-800" />
        <Skeleton className="h-8 w-24 rounded-full bg-neutral-800" />
      </div>

      {/* Cards rail */}
      <div className="flex gap-4 px-4 pb-8 overflow-hidden">
        {Array.from({ length: 4 }).map((_, i) => (
          <EventCardSkeleton key={i} variant="featured" />
        ))}
      </div>

      {/* Filter bar */}
      <div className="border-t border-neutral-800 pt-4 px-4 mt-2 flex gap-6">
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} className="h-4 w-16 bg-neutral-800" />
        ))}
      </div>
    </div>
  );
}

