import type { EventPreview } from "@/components/shared/event-card";
import { mockEvents } from "@/data/mock-events";
import { apiFetch } from "@/lib/api/client";

// ============================================================================
// Types
// ============================================================================

export type EventStatus = "DRAFT" | "PUBLISHED" | "CANCELLED" | "COMPLETED";

export interface ParkingLocation {
  name: string;
  address: string;
  cost: number;
  type: "garage" | "lot" | "street";
}

export interface EventHost {
  id: string;
  name: string;
  email: string;
}

/**
 * Full event object returned from GET /events/:id
 */
export interface Event {
  id: string;
  name: string;
  description: string;
  startDate: string;
  endDate: string;
  status: EventStatus;
  location: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  latitude?: number;
  longitude?: number;
  expectedAttendance: number;
  capacity?: number;
  parkingDetails?: string;
  parkingLocations?: ParkingLocation[];
  securityMeasures?: string;
  hasMetalDetectors?: boolean;
  hasBagCheck?: boolean;
  prohibitedItems?: string;
  hasFood?: boolean;
  hasAlcohol?: boolean;
  isFamilyFriendly?: boolean;
  hasWiFi?: boolean;
  hasElectricity?: boolean;
  providesTables?: boolean;
  providesChairs?: boolean;
  setupTime?: string;
  breakdownTime?: string;
  contactName?: string;
  contactEmail?: string;
  contactPhone?: string;
  imageUrls?: string[];
  videoUrl?: string;
  host: EventHost;
  vendorCount?: number;
  attendeeCount?: number;
  createdAt: string;
  updatedAt: string;
  publishedAt?: string;
}

/**
 * Data required to create a new event
 */
export interface CreateEventData {
  name: string;
  description: string;
  startDate: string;
  endDate: string;
  location: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  latitude?: number;
  longitude?: number;
  expectedAttendance: number;
  capacity?: number;
  parkingDetails?: string;
  parkingLocations?: ParkingLocation[];
  securityMeasures?: string;
  hasMetalDetectors?: boolean;
  hasBagCheck?: boolean;
  prohibitedItems?: string;
  hasFood?: boolean;
  hasAlcohol?: boolean;
  isFamilyFriendly?: boolean;
  hasWiFi?: boolean;
  hasElectricity?: boolean;
  providesTables?: boolean;
  providesChairs?: boolean;
  setupTime?: string;
  breakdownTime?: string;
  contactName?: string;
  contactEmail?: string;
  contactPhone?: string;
  imageUrls?: string[];
  videoUrl?: string;
}

/**
 * Data for updating an event (all fields optional)
 */
export type UpdateEventData = Partial<CreateEventData>;

/**
 * Query parameters for listing events
 */
export interface EventsQuery {
  page?: number;
  limit?: number;
  city?: string;
  state?: string;
  startDate?: string;
  endDate?: string;
  status?: EventStatus;
  lat?: number;
  lng?: number;
  radius?: number;
}

/**
 * Paginated response for events list
 */
export interface PaginatedEvents {
  events: EventPreview[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext?: boolean;
    hasPrev?: boolean;
  };
}

interface EventsResponse {
  events: EventPreview[];
  pagination?: PaginatedEvents["pagination"];
}

// ============================================================================
// API Functions
// ============================================================================

/**
 * Get paginated list of events with optional filtering
 */
export async function getEvents(query?: EventsQuery): Promise<PaginatedEvents> {
  try {
    const params = new URLSearchParams();

    if (query?.page) params.set("page", String(query.page));
    if (query?.limit) params.set("limit", String(query.limit));
    if (query?.city) params.set("city", query.city);
    if (query?.state) params.set("state", query.state);
    if (query?.startDate) params.set("startDate", query.startDate);
    if (query?.endDate) params.set("endDate", query.endDate);
    if (query?.status) params.set("status", query.status);
    if (query?.lat) params.set("lat", String(query.lat));
    if (query?.lng) params.set("lng", String(query.lng));
    if (query?.radius) params.set("radius", String(query.radius));

    const queryString = params.toString();
    const path = queryString ? `/events?${queryString}` : "/events?limit=12";

    const data = await apiFetch<EventsResponse>(path);

    return {
      events: data.events,
      pagination: data.pagination ?? {
        page: 1,
        limit: query?.limit ?? 12,
        total: data.events.length,
        totalPages: 1,
      },
    };
  } catch (error) {
    console.warn("Falling back to mock events:", error);
    return {
      events: mockEvents,
      pagination: {
        page: 1,
        limit: 12,
        total: mockEvents.length,
        totalPages: 1,
      },
    };
  }
}

/**
 * Get a single event by ID
 */
export async function getEventById(id: string): Promise<Event | undefined> {
  try {
    return await apiFetch<Event>(`/events/${id}`);
  } catch (error) {
    console.warn("Falling back to mock event:", error);
    const preview = mockEvents.find((event) => event.id === id);
    if (!preview) return undefined;

    // Convert preview to full Event for mock
    return {
      id: preview.id,
      name: preview.name,
      description: "Mock event description",
      startDate: preview.startDate,
      endDate: preview.startDate,
      status: "PUBLISHED",
      location: preview.location,
      address: "123 Mock Street",
      city: preview.location.split(", ")[1] ?? "Tulsa",
      state: "OK",
      zipCode: "74103",
      expectedAttendance: preview.attendees ?? 0,
      host: {
        id: "mock-host",
        name: preview.host,
        email: "host@example.com",
      },
      videoUrl: preview.videoUrl,
      imageUrls: preview.posterUrl ? [preview.posterUrl] : [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  }
}

/**
 * Create a new event (HOST role required)
 */
export async function createEvent(data: CreateEventData): Promise<Event> {
  return apiFetch<Event>("/events", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

/**
 * Update an existing event (HOST role, must be event owner)
 */
export async function updateEvent(
  id: string,
  data: UpdateEventData
): Promise<Event> {
  return apiFetch<Event>(`/events/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

/**
 * Delete an event (HOST role, must be event owner)
 */
export async function deleteEvent(id: string): Promise<void> {
  await apiFetch<{ message: string }>(`/events/${id}`, {
    method: "DELETE",
  });
}

/**
 * Publish a draft event (HOST role, must be event owner)
 */
export async function publishEvent(id: string): Promise<Event> {
  return apiFetch<Event>(`/events/${id}/publish`, {
    method: "POST",
  });
}

// Re-export EventPreview for convenience
export type { EventPreview };
