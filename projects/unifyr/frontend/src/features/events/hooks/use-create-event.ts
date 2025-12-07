"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createEvent, type CreateEventData, type Event } from "@/lib/api/events";
import { eventsKeys } from "./use-events-query";

/**
 * Hook to create a new event.
 *
 * Automatically invalidates the events list cache on success.
 *
 * @example
 * ```tsx
 * const { mutateAsync: createEvent, isPending } = useCreateEvent();
 *
 * const handleSubmit = async (data: CreateEventData) => {
 *   const event = await createEvent(data);
 *   router.push(`/events/${event.id}`);
 * };
 * ```
 */
export function useCreateEvent() {
  const queryClient = useQueryClient();

  return useMutation<Event, Error, CreateEventData>({
    mutationFn: createEvent,
    onSuccess: () => {
      // Invalidate events list to refetch with new event
      queryClient.invalidateQueries({ queryKey: eventsKeys.lists() });
    },
  });
}

