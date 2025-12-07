"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth, type UserRole } from "@/lib/auth-context";
import { Loader2 } from "lucide-react";

interface AuthGuardProps {
  children: React.ReactNode;
  /** Required role(s) to access this content */
  allowedRoles?: UserRole | UserRole[];
  /** Redirect path for unauthenticated users (default: /auth) */
  redirectTo?: string;
  /** Show loading state while checking auth */
  showLoader?: boolean;
}

/**
 * AuthGuard
 *
 * Protects routes/components that require authentication.
 * Optionally restricts access to specific roles.
 *
 * @example
 * ```tsx
 * // Require any authenticated user
 * <AuthGuard>
 *   <Dashboard />
 * </AuthGuard>
 *
 * // Require specific role
 * <AuthGuard allowedRoles="HOST">
 *   <HostDashboard />
 * </AuthGuard>
 *
 * // Require one of multiple roles
 * <AuthGuard allowedRoles={["HOST", "VENDOR"]}>
 *   <EventManagement />
 * </AuthGuard>
 * ```
 */
export function AuthGuard({
  children,
  allowedRoles,
  redirectTo = "/auth",
  showLoader = true,
}: AuthGuardProps) {
  const { user, isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isLoading) return;

    if (!isAuthenticated) {
      router.replace(redirectTo);
      return;
    }

    // Check role if specified
    if (allowedRoles && user) {
      const roles = Array.isArray(allowedRoles) ? allowedRoles : [allowedRoles];
      if (!roles.includes(user.role)) {
        // Redirect to their appropriate dashboard instead
        switch (user.role) {
          case "HOST":
            router.replace("/dashboard/host");
            break;
          case "VENDOR":
            router.replace("/dashboard/vendor");
            break;
          default:
            router.replace("/dashboard/attendee");
        }
      }
    }
  }, [isAuthenticated, isLoading, user, allowedRoles, router, redirectTo]);

  // Show loading state
  if (isLoading) {
    if (!showLoader) return null;
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  // Not authenticated
  if (!isAuthenticated) {
    return null;
  }

  // Check role
  if (allowedRoles && user) {
    const roles = Array.isArray(allowedRoles) ? allowedRoles : [allowedRoles];
    if (!roles.includes(user.role)) {
      return null;
    }
  }

  return <>{children}</>;
}

