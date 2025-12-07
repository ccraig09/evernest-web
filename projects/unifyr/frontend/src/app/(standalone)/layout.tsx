/**
 * Standalone Layout
 *
 * Minimal layout for full-bleed pages that don't need the app shell.
 * No header, sidebar, or mobile nav.
 *
 * Used for: auth, onboarding, landing pages, password reset, etc.
 */
export default function StandaloneLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

