"use client";

import { useMutation } from "@tanstack/react-query";
import { useAuth, type RegisterData, type UserRole } from "@/lib/auth-context";
import { useRouter } from "next/navigation";

interface UseRegisterOptions {
  /** Callback on successful registration */
  onSuccess?: () => void;
  /** Callback on registration error */
  onError?: (error: Error) => void;
}

/**
 * Get the appropriate dashboard route for a user role.
 */
function getDashboardRoute(role: UserRole): string {
  switch (role) {
    case "HOST":
      return "/dashboard/host";
    case "VENDOR":
      return "/dashboard/vendor";
    case "ATTENDEE":
    default:
      return "/dashboard/attendee";
  }
}

/**
 * Hook for handling user registration.
 *
 * Wraps the auth context register method with React Query mutation
 * for consistent loading/error states and automatic redirect based on role.
 *
 * @example
 * ```tsx
 * const { mutate: register, isPending, error } = useRegister();
 *
 * const handleSubmit = (data: RegisterData) => {
 *   register(data);
 * };
 * ```
 */
export function useRegister(options?: UseRegisterOptions) {
  const { register } = useAuth();
  const router = useRouter();

  return useMutation<void, Error, RegisterData>({
    mutationFn: register,
    onSuccess: (_, variables) => {
      options?.onSuccess?.();
      // Redirect to appropriate dashboard based on role
      router.push(getDashboardRoute(variables.role));
    },
    onError: (error) => {
      options?.onError?.(error);
    },
  });
}

