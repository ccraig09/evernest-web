"use client";

import { useMutation } from "@tanstack/react-query";
import { useAuth, type LoginData } from "@/lib/auth-context";
import { useRouter } from "next/navigation";

interface UseLoginOptions {
  /** Redirect path after successful login (default: /dashboard/attendee) */
  redirectTo?: string;
  /** Callback on successful login */
  onSuccess?: () => void;
  /** Callback on login error */
  onError?: (error: Error) => void;
}

/**
 * Hook for handling user login.
 *
 * Wraps the auth context login method with React Query mutation
 * for consistent loading/error states and optional redirect.
 *
 * @example
 * ```tsx
 * const { mutate: login, isPending, error } = useLogin({
 *   redirectTo: "/dashboard/host",
 * });
 *
 * const handleSubmit = (data: LoginData) => {
 *   login(data);
 * };
 * ```
 */
export function useLogin(options?: UseLoginOptions) {
  const { login } = useAuth();
  const router = useRouter();

  return useMutation<void, Error, LoginData>({
    mutationFn: login,
    onSuccess: () => {
      options?.onSuccess?.();
      if (options?.redirectTo) {
        router.push(options.redirectTo);
      } else {
        // Default redirect to attendee dashboard
        router.push("/dashboard/attendee");
      }
    },
    onError: (error) => {
      options?.onError?.(error);
    },
  });
}

