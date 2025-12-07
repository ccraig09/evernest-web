import { apiFetch } from "./client";

// ============================================================================
// Types
// ============================================================================

export type UserRole = "HOST" | "VENDOR" | "ATTENDEE";

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  phone?: string;
  avatarUrl?: string;
  createdAt?: string;
}

export interface AuthResponse {
  user: User;
  token: string;
  refreshToken: string;
}

export interface TokenResponse {
  token: string;
  refreshToken: string;
}

export interface RegisterData {
  email: string;
  password: string;
  name: string;
  role: UserRole;
  phone?: string;
}

export interface LoginData {
  email: string;
  password: string;
}

// ============================================================================
// Token Storage
// ============================================================================

const TOKEN_KEY = "unifyr_token";
const REFRESH_TOKEN_KEY = "unifyr_refresh_token";

export function getStoredToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
}

export function getStoredRefreshToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(REFRESH_TOKEN_KEY);
}

export function storeTokens(token: string, refreshToken: string): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
}

export function clearTokens(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
}

// ============================================================================
// Auth API Functions
// ============================================================================

/**
 * Register a new user with role selection.
 */
export async function register(data: RegisterData): Promise<AuthResponse> {
  const response = await apiFetch<AuthResponse>("/auth/register", {
    method: "POST",
    body: JSON.stringify(data),
  });

  storeTokens(response.token, response.refreshToken);
  return response;
}

/**
 * Authenticate user and return JWT tokens.
 */
export async function login(data: LoginData): Promise<AuthResponse> {
  const response = await apiFetch<AuthResponse>("/auth/login", {
    method: "POST",
    body: JSON.stringify(data),
  });

  storeTokens(response.token, response.refreshToken);
  return response;
}

/**
 * Refresh access token using refresh token.
 */
export async function refresh(refreshToken: string): Promise<TokenResponse> {
  const response = await apiFetch<TokenResponse>("/auth/refresh", {
    method: "POST",
    body: JSON.stringify({ refreshToken }),
  });

  storeTokens(response.token, response.refreshToken);
  return response;
}

/**
 * Logout user (invalidate refresh token).
 */
export async function logout(refreshToken: string): Promise<void> {
  try {
    await apiFetch<{ message: string }>("/auth/logout", {
      method: "POST",
      body: JSON.stringify({ refreshToken }),
    });
  } finally {
    // Always clear tokens locally, even if server request fails
    clearTokens();
  }
}

/**
 * Get current user's profile.
 */
export async function getCurrentUser(): Promise<User> {
  return apiFetch<User>("/users/me");
}

