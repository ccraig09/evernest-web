"use client";

import { useQuery } from "@tanstack/react-query";
import { getMyRegistrations, type Registration } from "@/lib/api/registrations";

/**
 * Query key factory for attendee queries.
 */
export const attendeeKeys = {
  all: ["attendee"] as const,
  registrations: () => [...attendeeKeys.all, "registrations"] as const,
};

/**
 * Hook to fetch the current attendee's event registrations.
 *
 * @example
 * ```tsx
 * const { data: registrations, isLoading } = useAttendeeRegistrations();
 * ```
 */
export function useAttendeeRegistrations() {
  return useQuery<Registration[], Error>({
    queryKey: attendeeKeys.registrations(),
    queryFn: getMyRegistrations,
  });
}
