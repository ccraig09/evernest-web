/**
 * Auth Types
 *
 * Re-export and extend types from the API layer for feature use.
 */

// Re-export core auth types from API layer
export type {
  User,
  UserRole,
  LoginData,
  RegisterData,
} from "@/lib/api/auth";

// Feature-specific types can be added here
export interface AuthFormState {
  isLoading: boolean;
  error: string | null;
}

