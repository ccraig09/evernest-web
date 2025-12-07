"use client";

import { ErrorFallback } from "@/components/shared/error-fallback";

export default function EventDetailError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6">
      <ErrorFallback
        title="Failed to load event"
        message="We couldn't load this event's details. The event might not exist or there was a connection issue."
        onRetry={reset}
      />
    </div>
  );
}

