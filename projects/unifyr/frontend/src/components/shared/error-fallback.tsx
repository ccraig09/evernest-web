"use client";

import { AlertTriangle, RefreshCw, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export interface ErrorFallbackProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  showHomeLink?: boolean;
}

export function ErrorFallback({
  title = "Something went wrong",
  message = "We encountered an unexpected error. Please try again.",
  onRetry,
  showHomeLink = true,
}: ErrorFallbackProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] px-4 text-center">
      <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center mb-6">
        <AlertTriangle className="w-8 h-8 text-red-500" />
      </div>
      
      <h2 className="text-2xl font-bold text-white mb-2">{title}</h2>
      <p className="text-neutral-400 mb-8 max-w-md">{message}</p>
      
      <div className="flex gap-4">
        {onRetry && (
          <Button
            onClick={onRetry}
            className="bg-primary text-black hover:bg-[#ffe066]"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Try Again
          </Button>
        )}
        
        {showHomeLink && (
          <Button
            asChild
            variant="outline"
            className="border-neutral-700 text-white hover:bg-neutral-800"
          >
            <Link href="/">
              <Home className="w-4 h-4 mr-2" />
              Go Home
            </Link>
          </Button>
        )}
      </div>
    </div>
  );
}

export function NotFoundFallback({
  title = "Not found",
  message = "The page or resource you're looking for doesn't exist.",
}: ErrorFallbackProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] px-4 text-center">
      <div className="text-8xl font-bold text-neutral-800 mb-4">404</div>
      
      <h2 className="text-2xl font-bold text-white mb-2">{title}</h2>
      <p className="text-neutral-400 mb-8 max-w-md">{message}</p>
      
      <Button
        asChild
        className="bg-primary text-black hover:bg-[#ffe066]"
      >
        <Link href="/">
          <Home className="w-4 h-4 mr-2" />
          Back to Home
        </Link>
      </Button>
    </div>
  );
}

