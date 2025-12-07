"use client";

import { useAuth } from "@/lib/auth-context";
import type { UserRole } from "@/lib/auth-context";

interface RequireAuthProps {
  children: React.ReactNode;
  /** Content to show when not authenticated */
  fallback?: React.ReactNode;
  /** Required role(s) */
  allowedRoles?: UserRole | UserRole[];
}

/**
 * RequireAuth
 *
 * Conditionally renders content based on authentication state.
 * Unlike AuthGuard, this does NOT redirect - it shows fallback content instead.
 *
 * Useful for:
 * - Showing different UI for logged in vs logged out users
 * - Hiding features based on role
 * - Conditional content within a page
 *
 * @example
 * ```tsx
 * // Show different content based on auth state
 * <RequireAuth fallback={<LoginPrompt />}>
 *   <UserProfile />
 * </RequireAuth>
 *
 * // Only show for specific roles
 * <RequireAuth allowedRoles="HOST" fallback={null}>
 *   <CreateEventButton />
 * </RequireAuth>
 * ```
 */
export function RequireAuth({
  children,
  fallback = null,
  allowedRoles,
}: RequireAuthProps) {
  const { user, isAuthenticated, isLoading } = useAuth();

  // Don't render anything while loading
  if (isLoading) {
    return null;
  }

  // Not authenticated - show fallback
  if (!isAuthenticated) {
    return <>{fallback}</>;
  }

  // Check role if specified
  if (allowedRoles && user) {
    const roles = Array.isArray(allowedRoles) ? allowedRoles : [allowedRoles];
    if (!roles.includes(user.role)) {
      return <>{fallback}</>;
    }
  }

  return <>{children}</>;
}

