"use client";

import { useState } from "react";
import { RSVPButton } from "@/components/shared/rsvp-button";
import { VendorApplyButton } from "@/components/shared/vendor-apply-button";
import { AuthModal } from "@/components/modals/auth-modal";

interface EventActionsProps {
  eventId: string;
  eventName: string;
}

export function EventActions({ eventId, eventName }: EventActionsProps) {
  const [isAuthOpen, setAuthOpen] = useState(false);

  const handleAuthRequired = () => setAuthOpen(true);

  return (
    <>
      <RSVPButton
        eventId={eventId}
        eventName={eventName}
        onAuthRequired={handleAuthRequired}
      />
      <VendorApplyButton
        eventId={eventId}
        eventName={eventName}
        onAuthRequired={handleAuthRequired}
      />

      <AuthModal open={isAuthOpen} onOpenChange={setAuthOpen} />
    </>
  );
}
