"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod/v4";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { useAuth, type UserRole } from "@/lib/auth-context";
import { Loader2 } from "lucide-react";

// ============================================================================
// Schemas
// ============================================================================

const loginSchema = z.object({
  email: z.email("Please enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});

const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.email("Please enter a valid email address"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[0-9]/, "Password must contain at least one number"),
});

type LoginFormData = z.infer<typeof loginSchema>;
type RegisterFormData = z.infer<typeof registerSchema>;

// ============================================================================
// Component
// ============================================================================

const roles: UserRole[] = ["HOST", "VENDOR", "ATTENDEE"];

const roleLabels: Record<UserRole, { title: string; description: string }> = {
  HOST: { title: "Host", description: "Create and manage events" },
  VENDOR: { title: "Vendor", description: "Apply to showcase at events" },
  ATTENDEE: { title: "Attendee", description: "Discover and attend events" },
};

export interface AuthModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AuthModal({ open, onOpenChange }: AuthModalProps) {
  const { login, register: registerUser } = useAuth();
  const [role, setRole] = useState<UserRole>("ATTENDEE");
  const [activeTab, setActiveTab] = useState<"login" | "register">("login");
  const [error, setError] = useState<string | null>(null);

  // Login form
  const loginForm = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  // Register form
  const registerForm = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: "", email: "", password: "" },
  });

  const isSubmitting =
    loginForm.formState.isSubmitting || registerForm.formState.isSubmitting;

  const handleLogin = async (data: LoginFormData) => {
    setError(null);
    try {
      await login(data);
      onOpenChange(false);
      loginForm.reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    }
  };

  const handleRegister = async (data: RegisterFormData) => {
    setError(null);
    try {
      await registerUser({ ...data, role });
      onOpenChange(false);
      registerForm.reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Registration failed");
    }
  };

  const handleTabChange = (value: string) => {
    setActiveTab(value as "login" | "register");
    setError(null);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg border border-border/60 bg-[#050505] text-white">
        <DialogHeader>
          <DialogTitle className="text-3xl font-semibold">
            {activeTab === "login"
              ? "Welcome back to Unifyr"
              : "Join Unifyr"}
          </DialogTitle>
          <DialogDescription className="text-slate-400">
            {activeTab === "login"
              ? "Sign in to continue your event journey."
              : "Choose your role and create your account."}
          </DialogDescription>
        </DialogHeader>

        {/* Role Selector - only shown for register */}
        {activeTab === "register" && (
          <div className="flex flex-wrap gap-3 py-4">
            {roles.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setRole(item)}
                disabled={isSubmitting}
                className={cn(
                  "flex flex-1 min-w-[120px] flex-col rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left transition-colors",
                  role === item && "border-primary bg-primary/10",
                  isSubmitting && "opacity-50 cursor-not-allowed"
                )}
              >
                <span className="text-xs uppercase tracking-[0.4em] text-slate-400">
                  {item}
                </span>
                <span className="text-lg font-semibold text-white">
                  {roleLabels[item].title}
                </span>
              </button>
            ))}
          </div>
        )}

        {/* Error Display */}
        {error && (
          <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
            {error}
          </div>
        )}

        <Tabs
          value={activeTab}
          onValueChange={handleTabChange}
          className="w-full"
        >
          <TabsList className="grid w-full grid-cols-2 bg-white/5">
            <TabsTrigger value="login" disabled={isSubmitting}>
              Login
            </TabsTrigger>
            <TabsTrigger value="register" disabled={isSubmitting}>
              Register
            </TabsTrigger>
          </TabsList>

          {/* Login Tab */}
          <TabsContent value="login" className="mt-6">
            <form
              onSubmit={loginForm.handleSubmit(handleLogin)}
              className="space-y-4"
            >
              <div className="space-y-2">
                <Label htmlFor="login-email">Email</Label>
                <Input
                  id="login-email"
                  type="email"
                  placeholder="you@unifyr.com"
                  disabled={isSubmitting}
                  {...loginForm.register("email")}
                  className={cn(
                    loginForm.formState.errors.email &&
                      "border-red-500 focus-visible:ring-red-500"
                  )}
                />
                {loginForm.formState.errors.email && (
                  <p className="text-xs text-red-400">
                    {loginForm.formState.errors.email.message}
                  </p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="login-password">Password</Label>
                <Input
                  id="login-password"
                  type="password"
                  placeholder="••••••••"
                  disabled={isSubmitting}
                  {...loginForm.register("password")}
                  className={cn(
                    loginForm.formState.errors.password &&
                      "border-red-500 focus-visible:ring-red-500"
                  )}
                />
                {loginForm.formState.errors.password && (
                  <p className="text-xs text-red-400">
                    {loginForm.formState.errors.password.message}
                  </p>
                )}
              </div>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-full bg-primary text-slate-900 hover:bg-[#ffe066]"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Signing in...
                  </>
                ) : (
                  "Continue"
                )}
              </Button>
            </form>
          </TabsContent>

          {/* Register Tab */}
          <TabsContent value="register" className="mt-6">
            <form
              onSubmit={registerForm.handleSubmit(handleRegister)}
              className="space-y-4"
            >
              <div className="space-y-2">
                <Label htmlFor="register-name">Full name</Label>
                <Input
                  id="register-name"
                  placeholder="Jordan Lee"
                  disabled={isSubmitting}
                  {...registerForm.register("name")}
                  className={cn(
                    registerForm.formState.errors.name &&
                      "border-red-500 focus-visible:ring-red-500"
                  )}
                />
                {registerForm.formState.errors.name && (
                  <p className="text-xs text-red-400">
                    {registerForm.formState.errors.name.message}
                  </p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="register-email">Email</Label>
                <Input
                  id="register-email"
                  type="email"
                  placeholder="you@unifyr.com"
                  disabled={isSubmitting}
                  {...registerForm.register("email")}
                  className={cn(
                    registerForm.formState.errors.email &&
                      "border-red-500 focus-visible:ring-red-500"
                  )}
                />
                {registerForm.formState.errors.email && (
                  <p className="text-xs text-red-400">
                    {registerForm.formState.errors.email.message}
                  </p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="register-password">Password</Label>
                <Input
                  id="register-password"
                  type="password"
                  placeholder="Create a strong password"
                  disabled={isSubmitting}
                  {...registerForm.register("password")}
                  className={cn(
                    registerForm.formState.errors.password &&
                      "border-red-500 focus-visible:ring-red-500"
                  )}
                />
                {registerForm.formState.errors.password && (
                  <p className="text-xs text-red-400">
                    {registerForm.formState.errors.password.message}
                  </p>
                )}
              </div>
              <Badge className="w-full justify-center rounded-full bg-white/10 text-slate-300">
                Role selected: {roleLabels[role].title}
              </Badge>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-full bg-primary text-slate-900 hover:bg-[#ffe066]"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Creating account...
                  </>
                ) : (
                  "Create account"
                )}
              </Button>
            </form>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
