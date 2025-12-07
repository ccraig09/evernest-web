import { AppShell } from "@/components/layout/app-shell";

/**
 * Main Layout
 *
 * Wraps pages that need the full app chrome:
 * - Header with navigation
 * - Sidebar with categories
 * - Mobile bottom nav
 *
 * Used for: home, events, dashboard, etc.
 */
export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppShell>{children}</AppShell>;
}

