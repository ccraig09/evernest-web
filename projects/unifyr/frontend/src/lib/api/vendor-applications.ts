import { apiFetch } from "./client";

// ============================================================================
// Types
// ============================================================================

export type ApplicationStatus = "PENDING" | "APPROVED" | "REJECTED";

export interface VendorInfo {
  id: string;
  name: string;
  email: string;
}

export interface EventSummary {
  id: string;
  name: string;
  startDate: string;
  location: string;
}

export interface VendorApplication {
  id: string;
  status: ApplicationStatus;
  businessName: string;
  description: string;
  productsServices?: string;
  setupNotes?: string;
  specialRequirements?: string;
  vendor: VendorInfo;
  event?: EventSummary;
  createdAt: string;
  reviewedAt?: string;
}

export interface ApplyData {
  businessName: string;
  description: string;
  productsServices?: string;
  setupNotes?: string;
  specialRequirements?: string;
}

export interface ApplicationsResponse {
  applications: VendorApplication[];
}

// ============================================================================
// Vendor API Functions (for vendors applying to events)
// ============================================================================

/**
 * Submit a vendor application to an event (VENDOR role required)
 */
export async function applyToEvent(
  eventId: string,
  data: ApplyData
): Promise<VendorApplication> {
  return apiFetch<VendorApplication>(
    `/events/${eventId}/vendor-applications`,
    {
      method: "POST",
      body: JSON.stringify(data),
    }
  );
}

/**
 * Get current user's vendor applications (VENDOR role required)
 */
export async function getMyApplications(
  status?: ApplicationStatus
): Promise<VendorApplication[]> {
  const path = status
    ? `/vendor/applications?status=${status}`
    : "/vendor/applications";

  const response = await apiFetch<ApplicationsResponse>(path);
  return response.applications;
}

/**
 * Check if the current user has applied to an event
 */
export async function getApplicationStatus(
  eventId: string
): Promise<VendorApplication | null> {
  try {
    const applications = await getMyApplications();
    return applications.find((a) => a.event?.id === eventId) ?? null;
  } catch {
    return null;
  }
}

// ============================================================================
// Host API Functions (for hosts managing applications)
// ============================================================================

/**
 * Get vendor applications for an event (HOST role, must be event owner)
 */
export async function getEventApplications(
  eventId: string,
  status?: ApplicationStatus
): Promise<VendorApplication[]> {
  const path = status
    ? `/events/${eventId}/vendor-applications?status=${status}`
    : `/events/${eventId}/vendor-applications`;

  const response = await apiFetch<ApplicationsResponse>(path);
  return response.applications;
}

/**
 * Approve a vendor application (HOST role, must be event owner)
 */
export async function approveApplication(
  eventId: string,
  applicationId: string
): Promise<VendorApplication> {
  return apiFetch<VendorApplication>(
    `/events/${eventId}/vendor-applications/${applicationId}/approve`,
    {
      method: "PUT",
    }
  );
}

/**
 * Reject a vendor application (HOST role, must be event owner)
 */
export async function rejectApplication(
  eventId: string,
  applicationId: string,
  reason?: string
): Promise<VendorApplication> {
  return apiFetch<VendorApplication>(
    `/events/${eventId}/vendor-applications/${applicationId}/reject`,
    {
      method: "PUT",
      body: JSON.stringify({ reason }),
    }
  );
}

