import { AttendeeDashboardContent } from "./content";

export const metadata = {
  title: "Attendee dashboard | Unifyr",
};

/**
 * Attendee Dashboard Page
 *
 * Shows the attendee's upcoming plans and saved events.
 * Protected by AuthGuard to ensure only authenticated attendees can access.
 */
export default function AttendeeDashboardPage() {
  return <AttendeeDashboardContent />;
}
