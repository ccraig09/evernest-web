/**
 * Auth Feature Module
 *
 * Handles authentication flows: login, registration, guards, and auth state.
 * Wraps lib/api/auth and lib/auth-context with feature-specific hooks.
 */

// Re-export hooks
export { useLogin, useRegister, useLogout } from "./hooks";

// Re-export components
export { AuthGuard, RequireAuth } from "./components";

// Re-export types
export * from "./types";
