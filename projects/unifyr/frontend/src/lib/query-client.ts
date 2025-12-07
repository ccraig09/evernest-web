import { QueryClient } from "@tanstack/react-query";

/**
 * Create a new QueryClient with default options.
 *
 * Called once per app lifecycle (in providers) to ensure
 * consistent caching and retry behavior across all queries.
 */
export function makeQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        // Stale time: how long data is considered fresh (5 minutes)
        staleTime: 5 * 60 * 1000,
        // Cache time: how long unused data stays in cache (30 minutes)
        gcTime: 30 * 60 * 1000,
        // Retry failed queries once
        retry: 1,
        // Don't refetch on window focus by default (can be overridden per-query)
        refetchOnWindowFocus: false,
      },
      mutations: {
        // Retry mutations once on failure
        retry: 1,
      },
    },
  });
}

// Singleton for client-side usage
let browserQueryClient: QueryClient | undefined;

/**
 * Get or create the QueryClient for browser usage.
 * Ensures we reuse the same client across re-renders.
 */
export function getQueryClient(): QueryClient {
  if (typeof window === "undefined") {
    // Server: always create a new client
    return makeQueryClient();
  }

  // Browser: reuse existing client
  if (!browserQueryClient) {
    browserQueryClient = makeQueryClient();
  }
  return browserQueryClient;
}

