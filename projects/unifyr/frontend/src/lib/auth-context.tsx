"use client";

import {
  createContext,
  useContext,
  useCallback,
  useEffect,
  useState,
  useMemo,
} from "react";
import type { ReactNode } from "react";
import {
  type User,
  type UserRole,
  type LoginData,
  type RegisterData,
  login as apiLogin,
  register as apiRegister,
  logout as apiLogout,
  refresh as apiRefresh,
  getCurrentUser,
  getStoredToken,
  getStoredRefreshToken,
  clearTokens,
} from "@/lib/api/auth";

// ============================================================================
// Types
// ============================================================================

export interface AuthContextValue {
  /** Current authenticated user, null if not logged in */
  user: User | null;
  /** True if user is authenticated */
  isAuthenticated: boolean;
  /** True while checking auth state on mount */
  isLoading: boolean;
  /** Login with email/password */
  login: (data: LoginData) => Promise<void>;
  /** Register a new account */
  register: (data: RegisterData) => Promise<void>;
  /** Logout and clear tokens */
  logout: () => Promise<void>;
}

// ============================================================================
// Context
// ============================================================================

const AuthContext = createContext<AuthContextValue | null>(null);

// ============================================================================
// Provider
// ============================================================================

export interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize auth state on mount
  useEffect(() => {
    async function initAuth() {
      const token = getStoredToken();
      const refreshToken = getStoredRefreshToken();

      if (!token && !refreshToken) {
        setIsLoading(false);
        return;
      }

      try {
        // Try to get current user with existing token
        const currentUser = await getCurrentUser();
        setUser(currentUser);
      } catch {
        // Token might be expired, try to refresh
        if (refreshToken) {
          try {
            await apiRefresh(refreshToken);
            const currentUser = await getCurrentUser();
            setUser(currentUser);
          } catch {
            // Refresh failed, clear tokens
            clearTokens();
          }
        }
      } finally {
        setIsLoading(false);
      }
    }

    initAuth();
  }, []);

  const login = useCallback(async (data: LoginData) => {
    const response = await apiLogin(data);
    setUser(response.user);
  }, []);

  const register = useCallback(async (data: RegisterData) => {
    const response = await apiRegister(data);
    setUser(response.user);
  }, []);

  const logout = useCallback(async () => {
    const refreshToken = getStoredRefreshToken();
    if (refreshToken) {
      await apiLogout(refreshToken);
    } else {
      clearTokens();
    }
    setUser(null);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: !!user,
      isLoading,
      login,
      register,
      logout,
    }),
    [user, isLoading, login, register, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// ============================================================================
// Hook
// ============================================================================

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

// Re-export types for convenience
export type { User, UserRole, LoginData, RegisterData };

