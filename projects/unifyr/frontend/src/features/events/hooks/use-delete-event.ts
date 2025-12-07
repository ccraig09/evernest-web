"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteEvent } from "@/lib/api/events";
import { eventsKeys } from "./use-events-query";

/**
 * Hook to delete an event.
 *
 * Automatically invalidates the events list cache on success.
 *
 * @example
 * ```tsx
 * const { mutateAsync: deleteEvent, isPending } = useDeleteEvent();
 *
 * const handleDelete = async () => {
 *   await deleteEvent(eventId);
 *   router.push("/events");
 * };
 * ```
 */
export function useDeleteEvent() {
  const queryClient = useQueryClient();

  return useMutation<void, Error, string>({
    mutationFn: deleteEvent,
    onSuccess: (_, id) => {
      // Remove the event from cache and invalidate list
      queryClient.removeQueries({ queryKey: eventsKeys.detail(id) });
      queryClient.invalidateQueries({ queryKey: eventsKeys.lists() });
    },
  });
}

