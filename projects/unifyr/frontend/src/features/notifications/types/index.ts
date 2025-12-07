/**
 * Notifications Types
 *
 * Types for notification feature (will integrate with API when ready).
 */

export type NotificationType =
  | "event_reminder"
  | "rsvp_confirmation"
  | "vendor_application_update"
  | "new_message"
  | "event_update";

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  link?: string;
  metadata?: Record<string, unknown>;
}

export interface NotificationPreferences {
  email: boolean;
  push: boolean;
  inApp: boolean;
}

