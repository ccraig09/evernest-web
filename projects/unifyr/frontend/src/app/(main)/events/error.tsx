"use client";

import { ErrorFallback } from "@/components/shared/error-fallback";

export default function EventsError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6">
      <ErrorFallback
        title="Failed to load events"
        message="We couldn't load the events. This might be a temporary issue."
        onRetry={reset}
      />
    </div>
  );
}

