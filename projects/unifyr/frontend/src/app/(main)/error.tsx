"use client";

import { ErrorFallback } from "@/components/shared/error-fallback";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <ErrorFallback
        title="Something went wrong"
        message="An unexpected error occurred. Please try again or return to the home page."
        onRetry={reset}
      />
    </div>
  );
}

