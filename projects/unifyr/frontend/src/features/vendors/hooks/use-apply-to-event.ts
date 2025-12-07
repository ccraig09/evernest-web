"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  applyToEvent,
  type ApplyData,
  type VendorApplication,
} from "@/lib/api/vendor-applications";
import { vendorKeys } from "./use-vendor-applications";

interface ApplyVariables {
  eventId: string;
  data: ApplyData;
}

/**
 * Hook to submit a vendor application to an event.
 *
 * @example
 * ```tsx
 * const { mutate: apply, isPending } = useApplyToEvent();
 *
 * const handleApply = (data: ApplyData) => {
 *   apply({ eventId, data });
 * };
 * ```
 */
export function useApplyToEvent() {
  const queryClient = useQueryClient();

  return useMutation<VendorApplication, Error, ApplyVariables>({
    mutationFn: ({ eventId, data }) => applyToEvent(eventId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: vendorKeys.applications() });
    },
  });
}

