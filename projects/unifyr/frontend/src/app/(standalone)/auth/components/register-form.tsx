"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Mail,
  Lock,
  User as UserIcon,
  AlertCircle,
  ArrowLeft,
  Loader2,
  ArrowRight,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { RoleSelect } from "./role-select";
import { useRegister } from "@/features/auth";
import type { UserRole } from "@/lib/api/auth";

// ============================================================================
// Schema
// ============================================================================

const registerSchema = z
  .object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Please enter a valid email address"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
    terms: z.boolean().refine((val) => val === true, {
      message: "You must agree to the terms",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type RegisterFormValues = z.infer<typeof registerSchema>;

// ============================================================================
// Component
// ============================================================================

interface RegisterFormProps {
  onSwitchToLogin: () => void;
}

export function RegisterForm({ onSwitchToLogin }: RegisterFormProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [localError, setLocalError] = useState<string | null>(null);

  const { mutate: register, isPending, error: apiError } = useRegister({
    onSuccess: () => {
      toast.success("Account created!", {
        description: "Welcome to Unifyr. Let's get started!",
      });
    },
  });

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      terms: false,
    },
  });

  async function handleContinue() {
    setLocalError(null);

    // Validate step 1 fields
    const isValid = await form.trigger([
      "name",
      "email",
      "password",
      "confirmPassword",
      "terms",
    ]);

    if (isValid) {
      setStep(2);
    }
  }

  function handleFinalSubmit() {
    if (!selectedRole) {
      setLocalError("Please select a role to continue.");
      return;
    }

    setLocalError(null);
    const formData = form.getValues();

    register({
      name: formData.name,
      email: formData.email,
      password: formData.password,
      role: selectedRole,
    });
  }

  const error = localError || apiError?.message;

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header */}
      <div className="mb-8">
        {step === 1 ? (
          <>
            <h2 className="text-2xl font-bold mb-2">Create Account</h2>
            <p className="text-neutral-400">
              Join the video-first event community.
            </p>
          </>
        ) : (
          <div className="flex items-center gap-3">
            <button
              onClick={() => setStep(1)}
              className="p-2 -ml-2 hover:bg-neutral-800 rounded-full text-neutral-400 hover:text-white transition-colors"
            >
              <ArrowLeft size={20} />
            </button>
            <div>
              <h2 className="text-2xl font-bold">Select Role</h2>
              <p className="text-neutral-400 text-sm">
                How will you use Unifyr?
              </p>
            </div>
          </div>
        )}
      </div>

      {error && (
        <div className="bg-red-500/10 border border-red-500/50 rounded-xl p-3 mb-6 flex items-start gap-3 text-red-400 text-sm">
          <AlertCircle size={18} className="shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {step === 1 ? (
        <Form {...form}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleContinue();
            }}
            className="space-y-4"
          >
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem className="space-y-1.5">
                  <FormLabel className="text-xs font-bold uppercase text-neutral-500 ml-1">
                    Full Name
                  </FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Input
                        placeholder="Alex Designer"
                        className="pl-10 bg-neutral-800/50 border-transparent focus:bg-neutral-800 focus:border-neon-blue rounded-2xl transition-all h-11"
                        {...field}
                      />
                      <UserIcon
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500"
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem className="space-y-1.5">
                  <FormLabel className="text-xs font-bold uppercase text-neutral-500 ml-1">
                    Email
                  </FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Input
                        type="email"
                        placeholder="name@example.com"
                        className="pl-10 bg-neutral-800/50 border-transparent focus:bg-neutral-800 focus:border-neon-blue rounded-2xl transition-all h-11"
                        {...field}
                      />
                      <Mail
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500"
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem className="space-y-1.5">
                    <FormLabel className="text-xs font-bold uppercase text-neutral-500 ml-1">
                      Password
                    </FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Input
                          type="password"
                          placeholder="••••••••"
                          className="pl-10 bg-neutral-800/50 border-transparent focus:bg-neutral-800 focus:border-neon-blue rounded-2xl transition-all h-11"
                          {...field}
                        />
                        <Lock
                          size={18}
                          className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500"
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="confirmPassword"
                render={({ field }) => (
                  <FormItem className="space-y-1.5">
                    <FormLabel className="text-xs font-bold uppercase text-neutral-500 ml-1">
                      Confirm
                    </FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Input
                          type="password"
                          placeholder="••••••••"
                          className="pl-10 bg-neutral-800/50 border-transparent focus:bg-neutral-800 focus:border-neon-blue rounded-2xl transition-all h-11"
                          {...field}
                        />
                        <Lock
                          size={18}
                          className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500"
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="terms"
              render={({ field }) => (
                <FormItem className="flex items-start gap-3 ml-1 pt-2 space-y-0">
                  <FormControl>
                    <Checkbox
                      checked={field.value}
                      onCheckedChange={field.onChange}
                      className="mt-1 border-neutral-700 data-[state=checked]:bg-yellow-400 data-[state=checked]:border-yellow-400 data-[state=checked]:text-black"
                    />
                  </FormControl>
                  <FormLabel className="text-xs text-neutral-400 cursor-pointer leading-relaxed font-normal">
                    I agree to the{" "}
                    <span className="text-white hover:underline">
                      Terms of Service
                    </span>{" "}
                    and{" "}
                    <span className="text-white hover:underline">
                      Privacy Policy
                    </span>
                    , including the Video-First Content Guidelines.
                  </FormLabel>
                </FormItem>
              )}
            />

            <Button
              type="submit"
              className="w-full h-12 mt-4 text-base font-bold shadow-[0_0_20px_rgba(250,204,21,0.2)] hover:shadow-[0_0_30px_rgba(250,204,21,0.4)] transition-all rounded-full"
            >
              Continue <ArrowRight size={18} />
            </Button>
          </form>
        </Form>
      ) : (
        <div className="space-y-8">
          <RoleSelect selectedRole={selectedRole} onSelect={setSelectedRole} />

          <Button
            onClick={handleFinalSubmit}
            disabled={isPending || !selectedRole}
            className="w-full h-12 text-base font-bold shadow-[0_0_20px_rgba(250,204,21,0.2)] hover:shadow-[0_0_30px_rgba(250,204,21,0.4)] transition-all rounded-full"
          >
            {isPending ? (
              <>
                <Loader2 size={20} className="animate-spin" /> Creating
                Account...
              </>
            ) : (
              "Create Account"
            )}
          </Button>
        </div>
      )}

      {step === 1 && (
        <div className="mt-8 text-center">
          <p className="text-neutral-500 text-sm">
            Already have an account?{" "}
            <button
              onClick={onSwitchToLogin}
              className="text-white font-bold hover:text-yellow-400 transition-colors"
            >
              Log in →
            </button>
          </p>
        </div>
      )}
    </div>
  );
}

