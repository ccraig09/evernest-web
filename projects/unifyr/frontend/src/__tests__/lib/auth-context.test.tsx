import { render, screen, waitFor, act } from "@testing-library/react";
import { AuthProvider, useAuth } from "@/lib/auth-context";

// Mock the auth API module
jest.mock("@/lib/api/auth", () => ({
  login: jest.fn(),
  register: jest.fn(),
  logout: jest.fn(),
  refresh: jest.fn(),
  getCurrentUser: jest.fn(),
  getStoredToken: jest.fn(() => null),
  getStoredRefreshToken: jest.fn(() => null),
  clearTokens: jest.fn(),
}));

// Import mocked functions
import * as authApi from "@/lib/api/auth";

const mockedAuthApi = authApi as jest.Mocked<typeof authApi>;

// Test component that uses the auth hook
function TestConsumer() {
  const { user, isAuthenticated, isLoading, login, logout } = useAuth();

  return (
    <div>
      <div data-testid="loading">{isLoading ? "loading" : "ready"}</div>
      <div data-testid="authenticated">
        {isAuthenticated ? "authenticated" : "not-authenticated"}
      </div>
      <div data-testid="user">{user?.name ?? "no-user"}</div>
      <button onClick={() => login({ email: "test@test.com", password: "pass" })}>
        Login
      </button>
      <button onClick={() => logout()}>Logout</button>
    </div>
  );
}

describe("AuthContext", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    // Reset to no stored tokens
    mockedAuthApi.getStoredToken.mockReturnValue(null);
    mockedAuthApi.getStoredRefreshToken.mockReturnValue(null);
  });

  it("provides initial state with no user", async () => {
    render(
      <AuthProvider>
        <TestConsumer />
      </AuthProvider>
    );

    // Wait for loading to complete
    await waitFor(() => {
      expect(screen.getByTestId("loading")).toHaveTextContent("ready");
    });

    expect(screen.getByTestId("authenticated")).toHaveTextContent(
      "not-authenticated"
    );
    expect(screen.getByTestId("user")).toHaveTextContent("no-user");
  });

  it("updates state after successful login", async () => {
    const mockUser = {
      id: "user-1",
      email: "test@test.com",
      name: "Test User",
      role: "ATTENDEE" as const,
    };

    mockedAuthApi.login.mockResolvedValueOnce({
      user: mockUser,
      token: "test-token",
      refreshToken: "test-refresh",
    });

    render(
      <AuthProvider>
        <TestConsumer />
      </AuthProvider>
    );

    // Wait for initial load
    await waitFor(() => {
      expect(screen.getByTestId("loading")).toHaveTextContent("ready");
    });

    // Click login button
    await act(async () => {
      screen.getByText("Login").click();
    });

    await waitFor(() => {
      expect(screen.getByTestId("authenticated")).toHaveTextContent(
        "authenticated"
      );
    });

    expect(screen.getByTestId("user")).toHaveTextContent("Test User");
    expect(mockedAuthApi.login).toHaveBeenCalledWith({
      email: "test@test.com",
      password: "pass",
    });
  });

  it("clears user after logout", async () => {
    const mockUser = {
      id: "user-1",
      email: "test@test.com",
      name: "Test User",
      role: "ATTENDEE" as const,
    };

    mockedAuthApi.login.mockResolvedValueOnce({
      user: mockUser,
      token: "test-token",
      refreshToken: "test-refresh",
    });

    mockedAuthApi.logout.mockResolvedValueOnce(undefined);
    mockedAuthApi.getStoredRefreshToken.mockReturnValue("test-refresh");

    render(
      <AuthProvider>
        <TestConsumer />
      </AuthProvider>
    );

    // Wait for initial load
    await waitFor(() => {
      expect(screen.getByTestId("loading")).toHaveTextContent("ready");
    });

    // Login first
    await act(async () => {
      screen.getByText("Login").click();
    });

    await waitFor(() => {
      expect(screen.getByTestId("authenticated")).toHaveTextContent(
        "authenticated"
      );
    });

    // Now logout
    await act(async () => {
      screen.getByText("Logout").click();
    });

    await waitFor(() => {
      expect(screen.getByTestId("authenticated")).toHaveTextContent(
        "not-authenticated"
      );
    });

    expect(screen.getByTestId("user")).toHaveTextContent("no-user");
  });

  it("attempts to restore session from stored token on mount", async () => {
    const mockUser = {
      id: "user-1",
      email: "test@test.com",
      name: "Stored User",
      role: "HOST" as const,
    };

    mockedAuthApi.getStoredToken.mockReturnValue("stored-token");
    mockedAuthApi.getCurrentUser.mockResolvedValueOnce(mockUser);

    render(
      <AuthProvider>
        <TestConsumer />
      </AuthProvider>
    );

    // Should show loading initially
    expect(screen.getByTestId("loading")).toHaveTextContent("loading");

    // Wait for session restoration
    await waitFor(() => {
      expect(screen.getByTestId("loading")).toHaveTextContent("ready");
    });

    expect(screen.getByTestId("authenticated")).toHaveTextContent(
      "authenticated"
    );
    expect(screen.getByTestId("user")).toHaveTextContent("Stored User");
  });

  it("throws error when useAuth is used outside AuthProvider", () => {
    // Suppress console.error for this test
    const consoleSpy = jest.spyOn(console, "error").mockImplementation(() => {});

    expect(() => {
      render(<TestConsumer />);
    }).toThrow("useAuth must be used within an AuthProvider");

    consoleSpy.mockRestore();
  });
});

