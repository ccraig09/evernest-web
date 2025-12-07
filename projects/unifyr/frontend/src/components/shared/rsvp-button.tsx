"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { useAuth } from "@/lib/auth-context";
import {
  registerForEvent,
  cancelRegistration,
  getRegistrationStatus,
  type Registration,
  type RSVPStatus,
} from "@/lib/api/registrations";
import { Loader2, Check, Calendar, X } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface RSVPButtonProps {
  eventId: string;
  eventName: string;
  onAuthRequired?: () => void;
}

export function RSVPButton({ eventId, eventName, onAuthRequired }: RSVPButtonProps) {
  const { isAuthenticated, user, isLoading: authLoading } = useAuth();
  const [registration, setRegistration] = useState<Registration | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isCheckingStatus, setIsCheckingStatus] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [ticketCount, setTicketCount] = useState(1);
  const [optInChat, setOptInChat] = useState(false);

  // Check registration status on mount
  useEffect(() => {
    async function checkStatus() {
      if (!isAuthenticated) {
        setIsCheckingStatus(false);
        return;
      }

      try {
        const status = await getRegistrationStatus(eventId);
        setRegistration(status);
      } catch (error) {
        console.error("Failed to check registration status:", error);
      } finally {
        setIsCheckingStatus(false);
      }
    }

    if (!authLoading) {
      checkStatus();
    }
  }, [eventId, isAuthenticated, authLoading]);

  const handleRSVP = async (status: "CONFIRMED" | "MAYBE") => {
    if (!isAuthenticated) {
      onAuthRequired?.();
      return;
    }

    setIsLoading(true);

    try {
      const response = await registerForEvent(eventId, {
        rsvpStatus: status,
        ticketCount,
        optedIntoCommunityChat: optInChat,
      });

      setRegistration({
        id: response.id,
        rsvpStatus: response.rsvpStatus,
        ticketCount: response.ticketCount,
        optedIntoCommunityChat: response.optedIntoCommunityChat,
        event: {
          id: eventId,
          name: eventName,
          startDate: "",
          location: "",
        },
        createdAt: response.createdAt,
      });

      toast.success(
        status === "CONFIRMED" ? "You're going!" : "Marked as maybe",
        {
          description: `You've RSVP'd to ${eventName}`,
        }
      );

      setIsDialogOpen(false);
    } catch (error) {
      toast.error("Failed to RSVP", {
        description: error instanceof Error ? error.message : "Please try again",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = async () => {
    setIsLoading(true);

    try {
      await cancelRegistration(eventId);
      setRegistration(null);

      toast.success("RSVP cancelled", {
        description: `You're no longer registered for ${eventName}`,
      });
    } catch (error) {
      toast.error("Failed to cancel", {
        description: error instanceof Error ? error.message : "Please try again",
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Show skeleton while checking auth/status
  if (authLoading || isCheckingStatus) {
    return (
      <Button
        disabled
        className="w-full rounded-full bg-primary/50 text-slate-900"
      >
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        Loading...
      </Button>
    );
  }

  // User is not authenticated
  if (!isAuthenticated) {
    return (
      <Button
        onClick={onAuthRequired}
        className="w-full rounded-full bg-primary text-slate-900 hover:bg-[#ffe066]"
      >
        <Calendar className="mr-2 h-4 w-4" />
        Sign in to RSVP
      </Button>
    );
  }

  // User is already registered
  if (registration) {
    return (
      <div className="space-y-2">
        <div
          className={cn(
            "flex items-center justify-center gap-2 rounded-full py-3 text-sm font-medium",
            registration.rsvpStatus === "CONFIRMED"
              ? "bg-green-500/20 text-green-400"
              : "bg-yellow-500/20 text-yellow-400"
          )}
        >
          <Check className="h-4 w-4" />
          {registration.rsvpStatus === "CONFIRMED" ? "You're going!" : "Maybe attending"}
          {registration.ticketCount > 1 && (
            <span className="text-xs opacity-70">
              ({registration.ticketCount} tickets)
            </span>
          )}
        </div>
        <Button
          variant="outline"
          onClick={handleCancel}
          disabled={isLoading}
          className="w-full rounded-full border-red-500/30 text-red-400 hover:bg-red-500/10"
        >
          {isLoading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <X className="mr-2 h-4 w-4" />
          )}
          Cancel RSVP
        </Button>
      </div>
    );
  }

  // User can RSVP - show dialog
  return (
    <>
      <Button
        onClick={() => setIsDialogOpen(true)}
        className="w-full rounded-full bg-primary text-slate-900 hover:bg-[#ffe066]"
      >
        <Calendar className="mr-2 h-4 w-4" />
        RSVP / Save event
      </Button>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-md border border-border/60 bg-[#050505] text-white">
          <DialogHeader>
            <DialogTitle className="text-2xl">RSVP to {eventName}</DialogTitle>
            <DialogDescription className="text-slate-400">
              Let the host know you're coming!
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="tickets">Number of tickets</Label>
              <Input
                id="tickets"
                type="number"
                min={1}
                max={10}
                value={ticketCount}
                onChange={(e) => setTicketCount(parseInt(e.target.value) || 1)}
                className="bg-transparent"
              />
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
              <Checkbox
                id="chat"
                checked={optInChat}
                onCheckedChange={(checked) => setOptInChat(checked as boolean)}
              />
              <Label htmlFor="chat" className="text-slate-300 cursor-pointer">
                Join the community chat for this event
              </Label>
            </div>
          </div>

          <div className="flex gap-2">
            <Button
              onClick={() => handleRSVP("MAYBE")}
              disabled={isLoading}
              variant="outline"
              className="flex-1 rounded-full border-white/20 text-white hover:bg-white/10"
            >
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : null}
              Maybe
            </Button>
            <Button
              onClick={() => handleRSVP("CONFIRMED")}
              disabled={isLoading}
              className="flex-1 rounded-full bg-primary text-slate-900 hover:bg-[#ffe066]"
            >
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Check className="mr-2 h-4 w-4" />
              )}
              I'm going!
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

