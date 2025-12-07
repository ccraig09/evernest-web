"use client";

import { QueryClientProvider } from "@tanstack/react-query";
import { ReactNode } from "react";
import { AuthProvider } from "@/lib/auth-context";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import { getQueryClient } from "@/lib/query-client";

/**
 * AppProviders
 *
 * Centralizes all application-wide providers in one place.
 * This keeps the root layout clean and makes provider management easier.
 *
 * Provider order (outermost to innermost):
 * 1. QueryClientProvider - React Query for server state
 * 2. AuthProvider - Authentication state and methods
 * 3. TooltipProvider - Radix tooltip context
 *
 * Toaster is rendered as a sibling, not a wrapper.
 */
export function AppProviders({ children }: { children: ReactNode }) {
  const queryClient = getQueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          {children}
          <Toaster richColors />
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

