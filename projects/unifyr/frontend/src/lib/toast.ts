import { toast } from "sonner";

/**
 * Toast helper functions for consistent messaging across the app.
 */

/**
 * Show a "Coming soon" toast for stub/unimplemented features.
 * @param featureName - Optional name of the feature to show in the toast
 */
export function showComingSoonToast(featureName?: string) {
  const description = featureName
    ? `${featureName} is coming soon.`
    : "This feature is coming soon.";

  toast.info("Coming soon", {
    description,
  });
}

/**
 * Show an error toast for failed actions.
 * @param action - The action that failed (e.g., "save event")
 * @param error - The error object or message
 */
export function showActionErrorToast(action: string, error: unknown) {
  const message =
    error instanceof Error ? error.message : "Please try again later.";

  toast.error(`Failed to ${action}`, {
    description: message,
  });
}

/**
 * Show a success toast for completed actions.
 * @param title - The success title
 * @param description - Optional description
 */
export function showSuccessToast(title: string, description?: string) {
  toast.success(title, {
    description,
  });
}
