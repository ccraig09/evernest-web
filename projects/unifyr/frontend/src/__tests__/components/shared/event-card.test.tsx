import { render, screen, fireEvent } from "@testing-library/react";
import { EventCard, EventPreview } from "@/components/shared/event-card";

const mockEvent: EventPreview = {
  id: "test-event-1",
  name: "Test Food Festival",
  location: "Downtown, Tulsa",
  startDate: "2025-12-15T10:00:00Z",
  category: "Food & Drink",
  host: "Test Host",
  hostAvatar: "https://example.com/avatar.jpg",
  attendees: 1500,
  distanceLabel: "2.5 mi",
  isPromoted: true,
  videoUrl: "https://example.com/video.mp4",
  posterUrl: "https://example.com/poster.jpg",
};

describe("EventCard", () => {
  it("renders event name", () => {
    render(<EventCard event={mockEvent} />);
    expect(screen.getByText("Test Food Festival")).toBeInTheDocument();
  });

  it("renders host name", () => {
    render(<EventCard event={mockEvent} />);
    expect(screen.getByText("Test Host")).toBeInTheDocument();
  });

  it("shows promoted badge when event is promoted", () => {
    render(<EventCard event={mockEvent} />);
    expect(screen.getByText("Promoted")).toBeInTheDocument();
  });

  it("hides promoted badge when event is not promoted", () => {
    render(<EventCard event={{ ...mockEvent, isPromoted: false }} />);
    expect(screen.queryByText("Promoted")).not.toBeInTheDocument();
  });

  it("invokes onOpen callback when card is clicked", () => {
    const openSpy = jest.fn();
    const { container } = render(<EventCard event={mockEvent} onOpen={openSpy} />);

    // Click on the card container (first child div)
    const card = container.firstChild as Element;
    fireEvent.click(card);
    expect(openSpy).toHaveBeenCalledWith(mockEvent.id);
  });

  it("shows host initial when no avatar provided", () => {
    render(<EventCard event={{ ...mockEvent, hostAvatar: undefined }} />);
    // Should show the first letter of host name as fallback
    expect(screen.getByText("T")).toBeInTheDocument();
  });

  it("renders with featured variant", () => {
    const { container } = render(<EventCard event={mockEvent} variant="featured" />);
    const card = container.firstChild as Element;
    // Featured variant has specific width classes
    expect(card).toHaveClass("min-w-[260px]");
    expect(card).toHaveClass("w-[260px]");
    expect(card).toHaveClass("h-[380px]");
  });

  it("renders with grid variant by default", () => {
    const { container } = render(<EventCard event={mockEvent} />);
    const card = container.firstChild as Element;
    // Grid variant has aspect ratio class
    expect(card).toHaveClass("aspect-[9/16]");
  });

  it("renders video element", () => {
    const { container } = render(<EventCard event={mockEvent} />);
    const video = container.querySelector("video");
    expect(video).toBeInTheDocument();
    expect(video).toHaveAttribute("src", mockEvent.videoUrl);
  });

  it("renders thumbnail image", () => {
    const { container } = render(<EventCard event={mockEvent} />);
    const img = container.querySelector("img");
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute("src", mockEvent.posterUrl);
  });
});
