/**
 * Vendors Feature Module
 *
 * Handles vendor-specific functionality: applications, dashboard, booth management.
 * Wraps lib/api/vendor-applications with feature-specific hooks.
 */

// Re-export hooks
export { useVendorApplications, useApplyToEvent, vendorKeys } from "./hooks";

// Re-export components
export { ApplicationStatsCards, RecommendedEventsSection } from "./components";

// Re-export types
export * from "./types";
