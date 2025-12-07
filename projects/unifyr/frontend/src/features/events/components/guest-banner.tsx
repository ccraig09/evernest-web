"use client";

import { useRouter } from "next/navigation";
import { Info } from "lucide-react";
import { useAuth } from "@/lib/auth-context";

/**
 * GuestBanner
 *
 * Displays a banner prompting unauthenticated users to sign up.
 * Automatically hidden when user is logged in or while auth state is loading.
 */
export function GuestBanner() {
  const router = useRouter();
  const { user, isLoading } = useAuth();

  // Don't show while loading or if user is authenticated
  if (isLoading || user) {
    return null;
  }

  return (
    <div className="mb-6">
      <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-3 flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm text-neutral-300">
          <Info size={16} className="text-neon-magenta" />
          <span>Browsing as guest. Create an account to save preferences.</span>
        </div>
        <button
          onClick={() => router.push("/auth")}
          className="bg-primary text-black text-xs font-bold px-3 py-1.5 rounded-full hover:bg-[#ffe066] transition-colors"
        >
          Sign Up Free
        </button>
      </div>
    </div>
  );
}

