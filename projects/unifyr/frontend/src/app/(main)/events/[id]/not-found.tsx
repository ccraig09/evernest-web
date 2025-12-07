import { NotFoundFallback } from "@/components/shared/error-fallback";

export default function EventNotFound() {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6">
      <NotFoundFallback
        title="Event not found"
        message="This event doesn't exist or may have been removed."
      />
    </div>
  );
}

