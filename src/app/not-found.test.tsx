import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import NotFound from "./not-found";

describe("NotFound page", () => {
  it("renders 404 message", () => {
    render(<NotFound />);

    expect(screen.getByText("Page not found")).toBeInTheDocument();
    expect(
      screen.getByText(/The page you're looking for doesn't exist/i)
    ).toBeInTheDocument();
  });

  it("renders home link", () => {
    render(<NotFound />);

    const homeLink = screen.getByText("Return home");
    expect(homeLink.closest("a")).toHaveAttribute("href", "/");
  });

  it("has correct styling classes", () => {
    render(<NotFound />);

    const heading = screen.getByText("Page not found");
    expect(heading).toHaveClass("text-3xl", "font-semibold");
  });
});
