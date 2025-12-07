"use client";

import { useQuery } from "@tanstack/react-query";
import { getEvents, type EventsQuery, type PaginatedEvents } from "@/lib/api/events";

/**
 * Query key factory for events queries.
 * Ensures consistent cache keys across the app.
 */
export const eventsKeys = {
  all: ["events"] as const,
  lists: () => [...eventsKeys.all, "list"] as const,
  list: (filters: EventsQuery) => [...eventsKeys.lists(), filters] as const,
  details: () => [...eventsKeys.all, "detail"] as const,
  detail: (id: string) => [...eventsKeys.details(), id] as const,
};

/**
 * Hook to fetch paginated list of events with optional filtering.
 *
 * @param query - Optional filter parameters (city, state, dates, etc.)
 * @returns Query result with events data, loading state, and error handling
 *
 * @example
 * ```tsx
 * const { data, isLoading, error } = useEventsQuery({ city: "Tulsa" });
 * ```
 */
export function useEventsQuery(query?: EventsQuery) {
  return useQuery<PaginatedEvents, Error>({
    queryKey: eventsKeys.list(query ?? {}),
    queryFn: () => getEvents(query),
  });
}

