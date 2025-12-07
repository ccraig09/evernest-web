import { NotFoundFallback } from "@/components/shared/error-fallback";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <NotFoundFallback
        title="Page not found"
        message="The page you're looking for doesn't exist or has been moved."
      />
    </div>
  );
}

