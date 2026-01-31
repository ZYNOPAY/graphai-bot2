import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Loading from "./loading";

describe("Loading page", () => {
  it("renders loading indicator", () => {
    render(<Loading />);

    expect(screen.getByText("Loading GraphAI")).toBeInTheDocument();
  });

  it("displays loading text", () => {
    render(<Loading />);

    const loadingText = screen.getByText("Loading GraphAI");
    expect(loadingText).toBeInTheDocument();
  });

  it("renders loading animation dots", () => {
    render(<Loading />);

    const container = screen.getByText("Loading GraphAI").parentElement;
    const dots = container?.querySelectorAll("span");
    
    // Should have 3 dots for animation
    expect(dots?.length).toBeGreaterThanOrEqual(3);
  });
});
