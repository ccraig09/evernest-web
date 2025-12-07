"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod/v4";
import { zodResolver } from "@hookform/resolvers/zod";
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
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/lib/auth-context";
import {
  applyToEvent,
  getApplicationStatus,
  type VendorApplication,
  type ApplicationStatus,
} from "@/lib/api/vendor-applications";
import { Loader2, Briefcase, Check, Clock, X } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

// ============================================================================
// Schema
// ============================================================================

const applySchema = z.object({
  businessName: z.string().min(2, "Business name is required"),
  description: z.string().min(10, "Please describe your business (10+ chars)"),
  productsServices: z.string().optional(),
  setupNotes: z.string().optional(),
  specialRequirements: z.string().optional(),
});

type ApplyFormData = z.infer<typeof applySchema>;

// ============================================================================
// Component
// ============================================================================

interface VendorApplyButtonProps {
  eventId: string;
  eventName: string;
  onAuthRequired?: () => void;
}

export function VendorApplyButton({
  eventId,
  eventName,
  onAuthRequired,
}: VendorApplyButtonProps) {
  const { isAuthenticated, user, isLoading: authLoading } = useAuth();
  const [application, setApplication] = useState<VendorApplication | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isCheckingStatus, setIsCheckingStatus] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const form = useForm<ApplyFormData>({
    resolver: zodResolver(applySchema),
    defaultValues: {
      businessName: "",
      description: "",
      productsServices: "",
      setupNotes: "",
      specialRequirements: "",
    },
  });

  // Check application status on mount
  useEffect(() => {
    async function checkStatus() {
      if (!isAuthenticated || user?.role !== "VENDOR") {
        setIsCheckingStatus(false);
        return;
      }

      try {
        const status = await getApplicationStatus(eventId);
        setApplication(status);
      } catch (error) {
        console.error("Failed to check application status:", error);
      } finally {
        setIsCheckingStatus(false);
      }
    }

    if (!authLoading) {
      checkStatus();
    }
  }, [eventId, isAuthenticated, user?.role, authLoading]);

  const handleApply = async (data: ApplyFormData) => {
    if (!isAuthenticated) {
      onAuthRequired?.();
      return;
    }

    setIsLoading(true);

    try {
      const response = await applyToEvent(eventId, data);

      setApplication(response);

      toast.success("Application submitted!", {
        description: `Your application to ${eventName} is pending review.`,
      });

      setIsDialogOpen(false);
      form.reset();
    } catch (error) {
      toast.error("Failed to submit application", {
        description:
          error instanceof Error ? error.message : "Please try again",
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
        variant="outline"
        className="w-full rounded-full border-white/20 text-white/50"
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
        variant="outline"
        className="w-full rounded-full border-white/20 text-white hover:bg-white/10"
      >
        <Briefcase className="mr-2 h-4 w-4" />
        Sign in to apply as vendor
      </Button>
    );
  }

  // User is not a vendor
  if (user?.role !== "VENDOR") {
    return (
      <Button
        disabled
        variant="outline"
        className="w-full rounded-full border-white/20 text-white/50 cursor-not-allowed"
      >
        <Briefcase className="mr-2 h-4 w-4" />
        Vendor accounts only
      </Button>
    );
  }

  // User has already applied
  if (application) {
    return (
      <ApplicationStatusBadge
        status={application.status}
        businessName={application.businessName}
      />
    );
  }

  // User can apply
  return (
    <>
      <Button
        onClick={() => setIsDialogOpen(true)}
        variant="outline"
        className="w-full rounded-full border-white/20 text-white hover:bg-white/10"
      >
        <Briefcase className="mr-2 h-4 w-4" />
        Apply as vendor
      </Button>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-lg border border-border/60 bg-[#050505] text-white">
          <DialogHeader>
            <DialogTitle className="text-2xl">
              Vendor Application
            </DialogTitle>
            <DialogDescription className="text-slate-400">
              Apply to showcase at {eventName}
            </DialogDescription>
          </DialogHeader>

          <form
            onSubmit={form.handleSubmit(handleApply)}
            className="space-y-4 py-2"
          >
            <div className="space-y-2">
              <Label htmlFor="businessName">Business name *</Label>
              <Input
                id="businessName"
                placeholder="Your business name"
                disabled={isLoading}
                {...form.register("businessName")}
                className={cn(
                  "bg-transparent",
                  form.formState.errors.businessName && "border-red-500"
                )}
              />
              {form.formState.errors.businessName && (
                <p className="text-xs text-red-400">
                  {form.formState.errors.businessName.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">About your business *</Label>
              <Textarea
                id="description"
                rows={3}
                placeholder="Tell the host about your business..."
                disabled={isLoading}
                {...form.register("description")}
                className={cn(
                  "bg-transparent",
                  form.formState.errors.description && "border-red-500"
                )}
              />
              {form.formState.errors.description && (
                <p className="text-xs text-red-400">
                  {form.formState.errors.description.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="productsServices">Products / Services</Label>
              <Input
                id="productsServices"
                placeholder="What will you be selling or offering?"
                disabled={isLoading}
                {...form.register("productsServices")}
                className="bg-transparent"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="setupNotes">Setup requirements</Label>
              <Input
                id="setupNotes"
                placeholder="e.g., 10x10 booth space needed"
                disabled={isLoading}
                {...form.register("setupNotes")}
                className="bg-transparent"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="specialRequirements">Special requirements</Label>
              <Input
                id="specialRequirements"
                placeholder="e.g., Need electrical outlet"
                disabled={isLoading}
                {...form.register("specialRequirements")}
                className="bg-transparent"
              />
            </div>

            <div className="flex gap-2 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsDialogOpen(false)}
                disabled={isLoading}
                className="flex-1 rounded-full border-white/20 text-white hover:bg-white/10"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isLoading}
                className="flex-1 rounded-full bg-primary text-slate-900 hover:bg-[#ffe066]"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  "Submit Application"
                )}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}

// ============================================================================
// Status Badge
// ============================================================================

function ApplicationStatusBadge({
  status,
  businessName,
}: {
  status: ApplicationStatus;
  businessName: string;
}) {
  const config = {
    PENDING: {
      icon: Clock,
      text: "Application pending",
      className: "bg-yellow-500/20 text-yellow-400",
    },
    APPROVED: {
      icon: Check,
      text: "Application approved",
      className: "bg-green-500/20 text-green-400",
    },
    REJECTED: {
      icon: X,
      text: "Application declined",
      className: "bg-red-500/20 text-red-400",
    },
  };

  const { icon: Icon, text, className } = config[status];

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-1 rounded-full py-3 text-sm font-medium",
        className
      )}
    >
      <div className="flex items-center gap-2">
        <Icon className="h-4 w-4" />
        {text}
      </div>
      <span className="text-xs opacity-70">{businessName}</span>
    </div>
  );
}

