"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/lib/auth-context";
import { useRouter } from "next/navigation";

interface UseLogoutOptions {
  /** Redirect path after logout (default: /) */
  redirectTo?: string;
  /** Callback on successful logout */
  onSuccess?: () => void;
}

/**
 * Hook for handling user logout.
 *
 * Wraps the auth context logout method with React Query mutation
 * and clears the query cache to prevent stale data.
 *
 * @example
 * ```tsx
 * const { mutate: logout, isPending } = useLogout();
 *
 * <button onClick={() => logout()}>Log out</button>
 * ```
 */
export function useLogout(options?: UseLogoutOptions) {
  const { logout } = useAuth();
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation<void, Error, void>({
    mutationFn: logout,
    onSuccess: () => {
      // Clear all cached queries on logout
      queryClient.clear();
      options?.onSuccess?.();
      router.push(options?.redirectTo ?? "/");
    },
  });
}

