import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import HomePage from "./home-page";
import {
  homeHighlights,
  homeStats,
  homeSuccessStats,
  homeClients,
} from "@/lib/constants/home";

describe("HomePage", () => {
  it("renders hero section with title and description", () => {
    render(<HomePage />);
    
    expect(
      screen.getByText(/GraphAI: Connected intelligence at enterprise scale/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/GraphAI connects data, analytics, and AI/i)
    ).toBeInTheDocument();
  });

  it("displays all highlights", () => {
    render(<HomePage />);
    
    homeHighlights.forEach((highlight) => {
      expect(screen.getByText(highlight.title)).toBeInTheDocument();
      expect(screen.getByText(highlight.description)).toBeInTheDocument();
    });
  });

  it("shows stats and success metrics", () => {
    render(<HomePage />);
    
    homeStats.forEach((stat) => {
      expect(screen.getByText(stat.label)).toBeInTheDocument();
      expect(screen.getByText(stat.value)).toBeInTheDocument();
    });
    
    homeSuccessStats.forEach((stat) => {
      expect(screen.getByText(stat.value)).toBeInTheDocument();
      expect(screen.getByText(stat.label)).toBeInTheDocument();
    });
  });

  it("displays client stories", () => {
    render(<HomePage />);
    
    homeClients.forEach((client) => {
      expect(screen.getByText(client.name)).toBeInTheDocument();
      expect(screen.getByText(client.description)).toBeInTheDocument();
    });
  });

  it("renders CTA buttons with correct links", () => {
    render(<HomePage />);
    
    const tryAssistantLink = screen.getByText("Try the AI Assistant");
    expect(tryAssistantLink.closest("a")).toHaveAttribute("href", "/chat");
    
    const exploreServicesLink = screen.getByText("Explore Services");
    expect(exploreServicesLink.closest("a")).toHaveAttribute("href", "/services");
  });

  it("renders platform badge", () => {
    render(<HomePage />);
    
    expect(screen.getByText("GraphAI Platform")).toBeInTheDocument();
  });

  it("renders customer success section", () => {
    render(<HomePage />);
    
    expect(screen.getByText(/Trusted by Industry Leaders/i)).toBeInTheDocument();
    expect(screen.getByText("Customer Success")).toBeInTheDocument();
  });

  it("renders how organizations use GraphAI section", () => {
    render(<HomePage />);
    
    expect(screen.getByText(/How Organizations Use GraphAI/i)).toBeInTheDocument();
    expect(screen.getByText(/Real-world impact across industries/i)).toBeInTheDocument();
  });

  it("renders GraphAI icon", () => {
    render(<HomePage />);
    
    const icon = screen.getByAltText("GraphAI icon");
    expect(icon).toBeInTheDocument();
  });
});
