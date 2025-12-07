"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateEvent, type UpdateEventData, type Event } from "@/lib/api/events";
import { eventsKeys } from "./use-events-query";

interface UpdateEventVariables {
  id: string;
  data: UpdateEventData;
}

/**
 * Hook to update an existing event.
 *
 * Automatically invalidates the specific event and events list cache on success.
 *
 * @example
 * ```tsx
 * const { mutateAsync: update, isPending } = useUpdateEvent();
 *
 * const handleUpdate = async () => {
 *   await update({ id: eventId, data: { name: "New Name" } });
 * };
 * ```
 */
export function useUpdateEvent() {
  const queryClient = useQueryClient();

  return useMutation<Event, Error, UpdateEventVariables>({
    mutationFn: ({ id, data }) => updateEvent(id, data),
    onSuccess: (_, { id }) => {
      // Invalidate both the specific event and the list
      queryClient.invalidateQueries({ queryKey: eventsKeys.detail(id) });
      queryClient.invalidateQueries({ queryKey: eventsKeys.lists() });
    },
  });
}

