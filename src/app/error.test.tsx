import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ErrorComponent from "./error";

const consoleErrorSpy = vi.spyOn(console, "error").mockImplementation(() => {});

describe("Error page", () => {
  afterEach(() => {
    consoleErrorSpy.mockClear();
  });

  it("renders error message", () => {
    const mockError = new globalThis.Error("Test error") as globalThis.Error & { digest?: string };
    const mockReset = vi.fn();

    render(<ErrorComponent error={mockError} reset={mockReset} />);

    expect(screen.getByText("Something went wrong")).toBeInTheDocument();
    expect(
      screen.getByText(/An unexpected error occurred/i)
    ).toBeInTheDocument();
  });

  it("calls reset function when button is clicked", async () => {
    const user = userEvent.setup();
    const mockError = new globalThis.Error("Test error") as globalThis.Error & { digest?: string };
    const mockReset = vi.fn();

    render(<ErrorComponent error={mockError} reset={mockReset} />);

    const resetButton = screen.getByText("Try again");
    await user.click(resetButton);

    expect(mockReset).toHaveBeenCalledTimes(1);
  });

  it("renders home link", () => {
    const mockError = new globalThis.Error("Test error") as globalThis.Error & { digest?: string };
    const mockReset = vi.fn();

    render(<ErrorComponent error={mockError} reset={mockReset} />);

    const homeLink = screen.getByText("Go home");
    expect(homeLink.closest("a")).toHaveAttribute("href", "/");
  });

  it("logs error to console", () => {
    const mockError = new globalThis.Error("Test error") as globalThis.Error & { digest?: string };
    const mockReset = vi.fn();

    render(<ErrorComponent error={mockError} reset={mockReset} />);

    expect(consoleErrorSpy).toHaveBeenCalledWith(mockError);
  });

  it("handles error with digest", () => {
    const mockError = new globalThis.Error("Test error") as globalThis.Error & { digest?: string };
    mockError.digest = "test-digest";
    const mockReset = vi.fn();

    render(<ErrorComponent error={mockError} reset={mockReset} />);

    expect(screen.getByText("Something went wrong")).toBeInTheDocument();
  });
});
