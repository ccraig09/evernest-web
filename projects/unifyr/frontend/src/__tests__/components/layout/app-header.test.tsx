import { render, screen, fireEvent } from "@testing-library/react";
import { AppHeader } from "@/components/layout/app-header";

const mockUser = {
  name: "Jordan Test",
  role: "HOST" as const,
  unreadMessages: 2,
};

describe("AppHeader", () => {
  it("renders user information", () => {
    render(
      <AppHeader
        user={mockUser}
        activeLocation="Tulsa, OK"
        onPlannerClick={jest.fn()}
        onCreateClick={jest.fn()}
      />
    );

    expect(screen.getByText(/Jordan Test/i)).toBeInTheDocument();
    expect(screen.getByText(/HOST/i)).toBeInTheDocument();
  });

  it("invokes planner callback", () => {
    const plannerSpy = jest.fn();
    render(
      <AppHeader
        user={mockUser}
        activeLocation="Tulsa, OK"
        onPlannerClick={plannerSpy}
      />
    );

    // Use getAllByText and click the visible button (not the sr-only span)
    const plannerButtons = screen.getAllByText(/Planner/i);
    const visibleButton = plannerButtons.find(
      (el) => !el.classList.contains("sr-only")
    );
    expect(visibleButton).toBeDefined();
    fireEvent.click(visibleButton!);
    expect(plannerSpy).toHaveBeenCalledTimes(1);
  });

  it("shows sign in buttons when user is not logged in", () => {
    render(<AppHeader activeLocation="Tulsa, OK" />);

    expect(screen.getByText(/Log in/i)).toBeInTheDocument();
    expect(screen.getByText(/Sign up/i)).toBeInTheDocument();
  });

  it("invokes sign in callback when clicking Log in", () => {
    const signInSpy = jest.fn();
    render(<AppHeader activeLocation="Tulsa, OK" onSignInClick={signInSpy} />);

    fireEvent.click(screen.getByText(/Log in/i));
    expect(signInSpy).toHaveBeenCalledTimes(1);
  });

  it("shows Create button for HOST role", () => {
    render(
      <AppHeader
        user={mockUser}
        activeLocation="Tulsa, OK"
        onCreateClick={jest.fn()}
      />
    );

    expect(screen.getByText(/Create/i)).toBeInTheDocument();
  });

  it("hides Create button for ATTENDEE role", () => {
    render(
      <AppHeader
        user={{ ...mockUser, role: "ATTENDEE" }}
        activeLocation="Tulsa, OK"
      />
    );

    expect(screen.queryByText(/Create/i)).not.toBeInTheDocument();
  });
});
