"use client";

import { useQuery } from "@tanstack/react-query";
import {
  getMyApplications,
  type VendorApplication,
  type ApplicationStatus,
} from "@/lib/api/vendor-applications";

/**
 * Query key factory for vendor queries.
 */
export const vendorKeys = {
  all: ["vendor"] as const,
  applications: () => [...vendorKeys.all, "applications"] as const,
  applicationsByStatus: (status?: ApplicationStatus) =>
    [...vendorKeys.applications(), status] as const,
};

/**
 * Hook to fetch the current vendor's applications.
 *
 * @param status - Optional status filter
 *
 * @example
 * ```tsx
 * // Get all applications
 * const { data: applications } = useVendorApplications();
 *
 * // Get only pending applications
 * const { data: pending } = useVendorApplications("PENDING");
 * ```
 */
export function useVendorApplications(status?: ApplicationStatus) {
  return useQuery<VendorApplication[], Error>({
    queryKey: vendorKeys.applicationsByStatus(status),
    queryFn: () => getMyApplications(status),
  });
}

