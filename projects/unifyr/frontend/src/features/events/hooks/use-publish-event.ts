"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { publishEvent, type Event } from "@/lib/api/events";
import { eventsKeys } from "./use-events-query";

/**
 * Hook to publish a draft event.
 *
 * Automatically invalidates the event cache on success.
 *
 * @example
 * ```tsx
 * const { mutateAsync: publish, isPending } = usePublishEvent();
 *
 * const handlePublish = async () => {
 *   await publish(eventId);
 *   toast.success("Event published!");
 * };
 * ```
 */
export function usePublishEvent() {
  const queryClient = useQueryClient();

  return useMutation<Event, Error, string>({
    mutationFn: publishEvent,
    onSuccess: (_, id) => {
      // Invalidate both the specific event and the list
      queryClient.invalidateQueries({ queryKey: eventsKeys.detail(id) });
      queryClient.invalidateQueries({ queryKey: eventsKeys.lists() });
    },
  });
}

