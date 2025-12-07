const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:3001/api/v1";

// Token storage keys - must match auth.ts
const TOKEN_KEY = "unifyr_token";
const REFRESH_TOKEN_KEY = "unifyr_refresh_token";

export interface ApiError {
  message: string;
  status?: number;
}

/**
 * Get stored auth token from localStorage
 */
function getAuthToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
}

/**
 * Get stored refresh token from localStorage
 */
function getRefreshToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(REFRESH_TOKEN_KEY);
}

/**
 * Store new tokens in localStorage
 */
function storeTokens(token: string, refreshToken: string): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
}

/**
 * Clear all tokens from localStorage
 */
function clearTokens(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
}

/**
 * Attempt to refresh the access token
 */
async function attemptTokenRefresh(): Promise<boolean> {
  const refreshToken = getRefreshToken();
  if (!refreshToken) return false;

  try {
    const response = await fetch(`${API_BASE_URL}/auth/refresh`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refreshToken }),
    });

    if (!response.ok) {
      clearTokens();
      return false;
    }

    const data = await response.json();
    storeTokens(data.token, data.refreshToken);
    return true;
  } catch {
    clearTokens();
    return false;
  }
}

/**
 * Main API fetch wrapper with auth token injection and 401 handling
 */
export async function apiFetch<T>(
  path: string,
  init?: RequestInit
): Promise<T> {
  const token = getAuthToken();

  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...(init?.headers ?? {}),
  };

  // Inject auth token if available
  if (token) {
    (headers as Record<string, string>)["Authorization"] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers,
    cache: init?.cache ?? "no-store",
  });

  // Handle 401 Unauthorized - attempt token refresh
  if (response.status === 401 && token) {
    const refreshed = await attemptTokenRefresh();

    if (refreshed) {
      // Retry the original request with new token
      const newToken = getAuthToken();
      const retryHeaders: HeadersInit = {
        "Content-Type": "application/json",
        ...(init?.headers ?? {}),
      };

      if (newToken) {
        (retryHeaders as Record<string, string>)[
          "Authorization"
        ] = `Bearer ${newToken}`;
      }

      const retryResponse = await fetch(`${API_BASE_URL}${path}`, {
        ...init,
        headers: retryHeaders,
        cache: init?.cache ?? "no-store",
      });

      if (!retryResponse.ok) {
        const message = await safeParseError(retryResponse);
        throw new Error(message);
      }

      return retryResponse.json() as Promise<T>;
    }

    // Refresh failed, throw auth error
    throw new Error("Session expired. Please log in again.");
  }

  if (!response.ok) {
    const message = await safeParseError(response);
    throw new Error(message);
  }

  return response.json() as Promise<T>;
}

async function safeParseError(response: Response): Promise<string> {
  try {
    const data = await response.json();
    return data?.error?.message ?? data?.message ?? response.statusText;
  } catch {
    return response.statusText;
  }
}
