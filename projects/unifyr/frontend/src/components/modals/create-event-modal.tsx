"use client";

import { useState } from "react";
import { useForm, FormProvider, useFormContext } from "react-hook-form";
import { z } from "zod/v4";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { createEvent, publishEvent } from "@/lib/api/events";
import { Loader2, Upload, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

// ============================================================================
// Schema
// ============================================================================

const eventFormSchema = z.object({
  // Video step
  videoUrl: z.string().optional(),

  // Basics step
  name: z.string().min(3, "Event name must be at least 3 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  startDate: z.string().min(1, "Start date is required"),
  endDate: z.string().optional(),
  expectedAttendance: z.number().min(1, "Expected attendance must be at least 1"),
  capacity: z.number().optional(),

  // Logistics step
  location: z.string().min(1, "Venue name is required"),
  address: z.string().min(1, "Address is required"),
  city: z.string().min(1, "City is required"),
  state: z.string().min(1, "State is required"),
  zipCode: z.string().min(5, "ZIP code is required"),

  // Amenities
  hasWiFi: z.boolean().optional(),
  hasElectricity: z.boolean().optional(),
  providesTables: z.boolean().optional(),
  hasFood: z.boolean().optional(),
  hasAlcohol: z.boolean().optional(),
  isFamilyFriendly: z.boolean().optional(),
});

type EventFormData = z.infer<typeof eventFormSchema>;

// ============================================================================
// Component
// ============================================================================

const steps = ["Video", "Basics", "Logistics", "Preview"] as const;
type Step = (typeof steps)[number];

export interface CreateEventModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CreateEventModal({ open, onOpenChange }: CreateEventModalProps) {
  const [activeStep, setActiveStep] = useState<Step>(steps[0]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const methods = useForm<EventFormData>({
    resolver: zodResolver(eventFormSchema),
    defaultValues: {
      name: "",
      description: "",
      startDate: "",
      endDate: "",
      expectedAttendance: 100,
      location: "",
      address: "",
      city: "",
      state: "",
      zipCode: "",
      hasWiFi: false,
      hasElectricity: false,
      providesTables: false,
      hasFood: false,
      hasAlcohol: false,
      isFamilyFriendly: true,
    },
  });

  const currentIndex = steps.indexOf(activeStep);
  const progress = ((currentIndex + 1) / steps.length) * 100;

  const handleClose = () => {
    methods.reset();
    setActiveStep(steps[0]);
    setError(null);
    onOpenChange(false);
  };

  const handleSaveDraft = async () => {
    setError(null);
    setIsSubmitting(true);

    try {
      const data = methods.getValues();

      // Validate required fields for draft
      if (!data.name || data.name.length < 3) {
        setError("Please provide an event name (at least 3 characters)");
        setActiveStep("Basics");
        setIsSubmitting(false);
        return;
      }

      await createEvent({
        name: data.name,
        description: data.description || "Draft event",
        startDate: data.startDate || new Date().toISOString(),
        endDate: data.endDate || data.startDate || new Date().toISOString(),
        location: data.location || "TBD",
        address: data.address || "TBD",
        city: data.city || "TBD",
        state: data.state || "OK",
        zipCode: data.zipCode || "00000",
        expectedAttendance: data.expectedAttendance || 100,
        capacity: data.capacity,
        hasWiFi: data.hasWiFi,
        hasElectricity: data.hasElectricity,
        providesTables: data.providesTables,
        hasFood: data.hasFood,
        hasAlcohol: data.hasAlcohol,
        isFamilyFriendly: data.isFamilyFriendly,
        videoUrl: data.videoUrl,
      });

      toast.success("Draft saved!", {
        description: "Your event has been saved as a draft.",
      });
      handleClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save draft");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePublish = async () => {
    setError(null);

    // Validate all fields before publishing
    const isValid = await methods.trigger();
    if (!isValid) {
      // Find the first step with errors
      const errors = methods.formState.errors;
      if (errors.name || errors.description || errors.startDate || errors.expectedAttendance) {
        setActiveStep("Basics");
      } else if (errors.location || errors.address || errors.city || errors.state || errors.zipCode) {
        setActiveStep("Logistics");
      }
      return;
    }

    setIsSubmitting(true);

    try {
      const data = methods.getValues();

      // Create the event first
      const event = await createEvent({
        name: data.name,
        description: data.description,
        startDate: data.startDate,
        endDate: data.endDate || data.startDate,
        location: data.location,
        address: data.address,
        city: data.city,
        state: data.state,
        zipCode: data.zipCode,
        expectedAttendance: data.expectedAttendance,
        capacity: data.capacity,
        hasWiFi: data.hasWiFi,
        hasElectricity: data.hasElectricity,
        providesTables: data.providesTables,
        hasFood: data.hasFood,
        hasAlcohol: data.hasAlcohol,
        isFamilyFriendly: data.isFamilyFriendly,
        videoUrl: data.videoUrl,
      });

      // Then publish it
      await publishEvent(event.id);

      toast.success("Event published!", {
        description: "Your event is now live and visible to attendees.",
      });
      handleClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to publish event");
    } finally {
      setIsSubmitting(false);
    }
  };

  const goNext = () => {
    setActiveStep(steps[Math.min(currentIndex + 1, steps.length - 1)]);
  };

  const goBack = () => {
    setActiveStep(steps[Math.max(currentIndex - 1, 0)]);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-3xl border border-border/60 bg-[#040404] text-white">
        <DialogHeader className="space-y-2">
          <DialogTitle className="text-3xl">Launch a new event</DialogTitle>
          <DialogDescription className="text-slate-400">
            Video-first workflow with Gemini helpers baked into every step.
          </DialogDescription>
        </DialogHeader>

        <FormProvider {...methods}>
          <div className="space-y-6">
            {/* Step Navigation */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                {steps.map((step) => (
                  <button
                    key={step}
                    type="button"
                    onClick={() => setActiveStep(step)}
                    disabled={isSubmitting}
                    className={cn(
                      "flex-1 rounded-full border border-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-widest transition-colors",
                      activeStep === step && "border-primary bg-primary/10 text-primary",
                      isSubmitting && "opacity-50 cursor-not-allowed"
                    )}
                  >
                    {step}
                  </button>
                ))}
              </div>
              <Progress value={progress} className="h-1.5 bg-white/10" />
            </div>

            {/* Error Display */}
            {error && (
              <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                {error}
              </div>
            )}

            {/* Step Content */}
            <div className="space-y-6">
              {activeStep === "Video" && <VideoStep disabled={isSubmitting} />}
              {activeStep === "Basics" && <BasicsStep disabled={isSubmitting} />}
              {activeStep === "Logistics" && <LogisticsStep disabled={isSubmitting} />}
              {activeStep === "Preview" && <PreviewStep />}
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between pt-4">
              <Button
                type="button"
                variant="ghost"
                className="text-slate-400 hover:text-white"
                onClick={goBack}
                disabled={currentIndex === 0 || isSubmitting}
              >
                Back
              </Button>
              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  variant="outline"
                  className="rounded-full border-white/20 text-white hover:bg-white/5"
                  onClick={handleSaveDraft}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : null}
                  Save Draft
                </Button>
                {currentIndex === steps.length - 1 ? (
                  <Button
                    type="button"
                    className="rounded-full bg-primary px-8 text-slate-900 hover:bg-[#ffe066]"
                    onClick={handlePublish}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Publishing...
                      </>
                    ) : (
                      "Publish"
                    )}
                  </Button>
                ) : (
                  <Button
                    type="button"
                    className="rounded-full bg-primary px-8 text-slate-900 hover:bg-[#ffe066]"
                    onClick={goNext}
                    disabled={isSubmitting}
                  >
                    Continue
                  </Button>
                )}
              </div>
            </div>
          </div>
        </FormProvider>
      </DialogContent>
    </Dialog>
  );
}

// ============================================================================
// Step Components
// ============================================================================

interface StepProps {
  disabled?: boolean;
}

function VideoStep({ disabled }: StepProps) {
  return (
    <div className="rounded-3xl border border-dashed border-white/20 bg-black/20 p-8 text-center">
      <Upload className="mx-auto h-12 w-12 text-slate-500" />
      <p className="mt-4 text-sm text-slate-300">
        Upload or drag & drop a 15-90s vertical video (MP4, MOV, WebM).
      </p>
      <Button
        type="button"
        className="mt-4 rounded-full bg-white/10 text-white hover:bg-white/20"
        disabled={disabled}
      >
        Upload hero video
      </Button>
      <p className="mt-3 text-xs uppercase tracking-[0.4em] text-slate-500">
        Mandatory for every event
      </p>
    </div>
  );
}

function BasicsStep({ disabled }: StepProps) {
  const {
    register,
    formState: { errors },
  } = useFormContext<EventFormData>();

  return (
    <div className="grid gap-4">
      <div className="space-y-2">
        <Label htmlFor="event-name">Event name *</Label>
        <Input
          id="event-name"
          placeholder="Futurist Vendor Showcase"
          disabled={disabled}
          {...register("name")}
          className={cn(errors.name && "border-red-500")}
        />
        {errors.name && (
          <p className="text-xs text-red-400">{errors.name.message}</p>
        )}
      </div>
      <div className="space-y-2">
        <Label htmlFor="event-desc">Description *</Label>
        <Textarea
          id="event-desc"
          rows={4}
          placeholder="Tell attendees what makes this event special"
          disabled={disabled}
          {...register("description")}
          className={cn(errors.description && "border-red-500")}
        />
        {errors.description && (
          <p className="text-xs text-red-400">{errors.description.message}</p>
        )}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="event-date">Start date *</Label>
          <Input
            type="datetime-local"
            id="event-date"
            disabled={disabled}
            {...register("startDate")}
            className={cn(errors.startDate && "border-red-500")}
          />
          {errors.startDate && (
            <p className="text-xs text-red-400">{errors.startDate.message}</p>
          )}
        </div>
        <div className="space-y-2">
          <Label htmlFor="event-capacity">Expected attendance *</Label>
          <Input
            type="number"
            id="event-capacity"
            placeholder="1500"
            disabled={disabled}
            {...register("expectedAttendance")}
            className={cn(errors.expectedAttendance && "border-red-500")}
          />
          {errors.expectedAttendance && (
            <p className="text-xs text-red-400">
              {errors.expectedAttendance.message}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function LogisticsStep({ disabled }: StepProps) {
  const {
    register,
    setValue,
    watch,
    formState: { errors },
  } = useFormContext<EventFormData>();

  const stateValue = watch("state");

  return (
    <div className="grid gap-4">
      <div className="space-y-2">
        <Label htmlFor="event-location">Venue name *</Label>
        <Input
          id="event-location"
          placeholder="Neon Plaza"
          disabled={disabled}
          {...register("location")}
          className={cn(errors.location && "border-red-500")}
        />
        {errors.location && (
          <p className="text-xs text-red-400">{errors.location.message}</p>
        )}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="event-address">Address *</Label>
          <Input
            id="event-address"
            placeholder="123 Neon Ave"
            disabled={disabled}
            {...register("address")}
            className={cn(errors.address && "border-red-500")}
          />
          {errors.address && (
            <p className="text-xs text-red-400">{errors.address.message}</p>
          )}
        </div>
        <div className="space-y-2">
          <Label htmlFor="event-city">City *</Label>
          <Input
            id="event-city"
            placeholder="Tulsa"
            disabled={disabled}
            {...register("city")}
            className={cn(errors.city && "border-red-500")}
          />
          {errors.city && (
            <p className="text-xs text-red-400">{errors.city.message}</p>
          )}
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <div className="space-y-2">
          <Label>State *</Label>
          <Select
            disabled={disabled}
            value={stateValue}
            onValueChange={(value) => setValue("state", value)}
          >
            <SelectTrigger className={cn("bg-transparent", errors.state && "border-red-500")}>
              <SelectValue placeholder="Select state" />
            </SelectTrigger>
            <SelectContent className="bg-[#050505] text-white">
              <SelectItem value="OK">Oklahoma</SelectItem>
              <SelectItem value="TX">Texas</SelectItem>
              <SelectItem value="CA">California</SelectItem>
              <SelectItem value="NY">New York</SelectItem>
              <SelectItem value="FL">Florida</SelectItem>
            </SelectContent>
          </Select>
          {errors.state && (
            <p className="text-xs text-red-400">{errors.state.message}</p>
          )}
        </div>
        <div className="space-y-2">
          <Label htmlFor="event-zip">ZIP *</Label>
          <Input
            id="event-zip"
            placeholder="74103"
            disabled={disabled}
            {...register("zipCode")}
            className={cn(errors.zipCode && "border-red-500")}
          />
          {errors.zipCode && (
            <p className="text-xs text-red-400">{errors.zipCode.message}</p>
          )}
        </div>
        <div className="space-y-2">
          <Label>Country</Label>
          <Input placeholder="USA" disabled value="USA" />
        </div>
      </div>

      {/* Amenities */}
      <div className="mt-4 space-y-3">
        <Label className="text-slate-400">Amenities provided</Label>
        <div className="grid gap-3 sm:grid-cols-2">
          <AmenityCheckbox
            id="hasWiFi"
            label="Wi-Fi available"
            disabled={disabled}
          />
          <AmenityCheckbox
            id="hasElectricity"
            label="Power outlets"
            disabled={disabled}
          />
          <AmenityCheckbox
            id="providesTables"
            label="Tables provided"
            disabled={disabled}
          />
          <AmenityCheckbox
            id="hasFood"
            label="Food vendors"
            disabled={disabled}
          />
          <AmenityCheckbox
            id="hasAlcohol"
            label="Alcohol served"
            disabled={disabled}
          />
          <AmenityCheckbox
            id="isFamilyFriendly"
            label="Family friendly"
            disabled={disabled}
          />
        </div>
      </div>
    </div>
  );
}

function AmenityCheckbox({
  id,
  label,
  disabled,
}: {
  id: keyof EventFormData;
  label: string;
  disabled?: boolean;
}) {
  const { watch, setValue } = useFormContext<EventFormData>();
  const value = watch(id);

  return (
    <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
      <Checkbox
        id={id}
        disabled={disabled}
        checked={value as boolean}
        onCheckedChange={(checked) => setValue(id, checked as boolean)}
      />
      <Label htmlFor={id} className="text-slate-300 cursor-pointer">
        {label}
      </Label>
    </div>
  );
}

function PreviewStep() {
  const { getValues } = useFormContext<EventFormData>();
  const data = getValues();

  const formatDate = (dateString: string) => {
    if (!dateString) return "Not set";
    try {
      return new Date(dateString).toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
      });
    } catch {
      return dateString;
    }
  };

  const amenities = [
    data.hasWiFi && "Wi-Fi",
    data.hasElectricity && "Power",
    data.providesTables && "Tables",
    data.hasFood && "Food",
    data.hasAlcohol && "Alcohol",
    data.isFamilyFriendly && "Family Friendly",
  ].filter(Boolean);

  return (
    <div className="space-y-4">
      <p className="text-slate-300">
        Review the summary before publishing. All fields map directly to the backend API.
      </p>
      <div className="rounded-3xl border border-white/10 bg-black/20 p-5 text-sm text-slate-200 space-y-3">
        <div className="flex items-start gap-2">
          <CheckCircle2 className="h-4 w-4 text-green-400 mt-0.5 shrink-0" />
          <div>
            <strong>Name:</strong> {data.name || "Not set"}
          </div>
        </div>
        <div className="flex items-start gap-2">
          <CheckCircle2 className="h-4 w-4 text-green-400 mt-0.5 shrink-0" />
          <div>
            <strong>Schedule:</strong> {formatDate(data.startDate)}
          </div>
        </div>
        <div className="flex items-start gap-2">
          <CheckCircle2 className="h-4 w-4 text-green-400 mt-0.5 shrink-0" />
          <div>
            <strong>Location:</strong>{" "}
            {data.location
              ? `${data.location} · ${data.city || ""}, ${data.state || ""}`
              : "Not set"}
          </div>
        </div>
        <div className="flex items-start gap-2">
          <CheckCircle2 className="h-4 w-4 text-green-400 mt-0.5 shrink-0" />
          <div>
            <strong>Expected:</strong> {data.expectedAttendance || 0} attendees
          </div>
        </div>
        {amenities.length > 0 && (
          <div className="flex items-start gap-2">
            <CheckCircle2 className="h-4 w-4 text-green-400 mt-0.5 shrink-0" />
            <div>
              <strong>Amenities:</strong> {amenities.join(", ")}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
