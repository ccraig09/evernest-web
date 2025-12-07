/**
 * Vendors Types
 *
 * Re-export and extend types from the API layer for feature use.
 */

// Re-export vendor application types from API layer
export type {
  VendorApplication,
  ApplicationStatus,
  ApplyData,
  VendorInfo,
} from "@/lib/api/vendor-applications";

// Alias for clarity
export type { ApplyData as CreateVendorApplicationData } from "@/lib/api/vendor-applications";

// Feature-specific types
export interface VendorStats {
  pendingApplicationsCount: number;
  approvedApplicationsCount: number;
  upcomingEventsCount: number;
}
