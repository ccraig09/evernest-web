"use client";

import { useQuery } from "@tanstack/react-query";
import { getEventById, type Event } from "@/lib/api/events";
import { eventsKeys } from "./use-events-query";

/**
 * Hook to fetch a single event by ID.
 *
 * @param id - The event ID to fetch
 * @param options - Optional query options (enabled, etc.)
 * @returns Query result with event data, loading state, and error handling
 *
 * @example
 * ```tsx
 * const { data: event, isLoading } = useEvent(eventId);
 * ```
 */
export function useEvent(id: string, options?: { enabled?: boolean }) {
  return useQuery<Event | undefined, Error>({
    queryKey: eventsKeys.detail(id),
    queryFn: () => getEventById(id),
    enabled: options?.enabled ?? !!id,
  });
}

