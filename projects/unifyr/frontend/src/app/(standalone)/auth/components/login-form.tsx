"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Mail, Lock, AlertCircle, Loader2 } from "lucide-react";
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
import { useLogin } from "@/features/auth";
import { showComingSoonToast } from "@/lib/toast";

// ============================================================================
// Schema
// ============================================================================

const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(1, "Password is required"),
  rememberMe: z.boolean(),
});

type LoginFormValues = z.infer<typeof loginSchema>;

// ============================================================================
// Component
// ============================================================================

interface LoginFormProps {
  onSwitchToRegister: () => void;
}

export function LoginForm({ onSwitchToRegister }: LoginFormProps) {
  const {
    mutate: login,
    isPending,
    error,
  } = useLogin({
    onSuccess: () => {
      toast.success("Welcome back!", {
        description: "You have been logged in successfully.",
      });
    },
  });

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
  });

  function onSubmit(data: LoginFormValues) {
    login({
      email: data.email,
      password: data.password,
    });
  }

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-2">Welcome back</h2>
        <p className="text-neutral-400">
          Enter your credentials to access your dashboard.
        </p>
      </div>

      {error && (
        <div className="bg-red-500/10 border border-red-500/50 rounded-xl p-3 mb-6 flex items-start gap-3 text-red-400 text-sm">
          <AlertCircle size={18} className="shrink-0 mt-0.5" />
          <span>{error.message}</span>
        </div>
      )}

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem className="space-y-1.5">
                <FormLabel className="text-xs font-bold uppercase text-neutral-500 ml-1">
                  Email Address
                </FormLabel>
                <FormControl>
                  <div className="relative">
                    <Input
                      type="email"
                      placeholder="name@example.com"
                      className="pl-10 bg-neutral-800/50 border-transparent focus:bg-neutral-800 focus:border-neon-blue rounded-2xl transition-all h-11"
                      disabled={isPending}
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
                      className="pl-10 pr-36 bg-neutral-800/50 border-transparent focus:bg-neutral-800 focus:border-neon-blue rounded-2xl transition-all h-11"
                      disabled={isPending}
                      {...field}
                    />
                    <Lock
                      size={18}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500"
                    />
                    <button
                      type="button"
                      onClick={() => showComingSoonToast("Password reset")}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-medium text-neon-blue hover:text-white transition-colors"
                      tabIndex={-1}
                    >
                      Forgot password?
                    </button>
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="rememberMe"
            render={({ field }) => (
              <FormItem className="flex items-center gap-2 ml-1 space-y-0">
                <FormControl>
                  <Checkbox
                    checked={field.value}
                    onCheckedChange={field.onChange}
                    className="border-neutral-700 data-[state=checked]:bg-yellow-400 data-[state=checked]:border-yellow-400 data-[state=checked]:text-black"
                  />
                </FormControl>
                <FormLabel className="text-sm text-neutral-300 cursor-pointer font-normal">
                  Remember me for 30 days
                </FormLabel>
              </FormItem>
            )}
          />

          <Button
            type="submit"
            className="w-full h-12 text-base font-bold shadow-[0_0_20px_rgba(250,204,21,0.2)] hover:shadow-[0_0_30px_rgba(250,204,21,0.4)] transition-all rounded-full"
            disabled={isPending}
          >
            {isPending ? (
              <>
                <Loader2 size={20} className="animate-spin" /> Logging in...
              </>
            ) : (
              "Log In"
            )}
          </Button>
        </form>
      </Form>

      <div className="mt-8 text-center">
        <p className="text-neutral-500 text-sm">
          New to Unifyr?{" "}
          <button
            onClick={onSwitchToRegister}
            className="text-white font-bold hover:text-yellow-400 transition-colors"
          >
            Create an account →
          </button>
        </p>
      </div>
    </div>
  );
}
