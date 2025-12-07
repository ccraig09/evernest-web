"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  registerForEvent,
  cancelRegistration,
  type RegisterData,
  type RegisterResponse,
} from "@/lib/api/registrations";
import { attendeeKeys } from "./use-attendee-registrations";

interface RsvpVariables {
  eventId: string;
  data: RegisterData;
}

/**
 * Hook to RSVP to an event.
 *
 * @example
 * ```tsx
 * const { mutate: rsvp, isPending } = useRsvp();
 *
 * const handleRsvp = () => {
 *   rsvp({ eventId, data: { rsvpStatus: "CONFIRMED" } });
 * };
 * ```
 */
export function useRsvp() {
  const queryClient = useQueryClient();

  return useMutation<RegisterResponse, Error, RsvpVariables>({
    mutationFn: ({ eventId, data }) => registerForEvent(eventId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: attendeeKeys.registrations() });
    },
  });
}

/**
 * Hook to cancel an event registration.
 *
 * @example
 * ```tsx
 * const { mutate: cancel, isPending } = useCancelRsvp();
 *
 * const handleCancel = () => {
 *   cancel(eventId);
 * };
 * ```
 */
export function useCancelRsvp() {
  const queryClient = useQueryClient();

  return useMutation<void, Error, string>({
    mutationFn: cancelRegistration,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: attendeeKeys.registrations() });
    },
  });
}
