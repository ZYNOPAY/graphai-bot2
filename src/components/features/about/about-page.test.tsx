import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import AboutPage from "./about-page";
import { aboutValues } from "@/lib/constants/about";

describe("AboutPage", () => {
  it("renders about page content", () => {
    render(<AboutPage />);
    
    expect(screen.getByText(/Building the future of connected data intelligence/i)).toBeInTheDocument();
    expect(
      screen.getByText(/At GraphAI, we believe that data should not just be stored/i)
    ).toBeInTheDocument();
  });

  it("renders mission and focus sections", () => {
    render(<AboutPage />);
    
    expect(screen.getByText("Our mission")).toBeInTheDocument();
    expect(screen.getByText(/Our mission is to bring the power of connected data/i)).toBeInTheDocument();
    
    expect(screen.getByText("Our focus")).toBeInTheDocument();
    expect(screen.getByText(/With a focus on trust, transparency, and innovation/i)).toBeInTheDocument();
  });

  it("displays all values", () => {
    render(<AboutPage />);
    
    aboutValues.forEach((value) => {
      expect(screen.getByText(value.title)).toBeInTheDocument();
      expect(screen.getByText(value.description)).toBeInTheDocument();
    });
  });

  it("renders how we work section", () => {
    render(<AboutPage />);
    
    expect(screen.getByText("How we work")).toBeInTheDocument();
    expect(
      screen.getByText(/We combine graph intelligence, analytics, and AI/i)
    ).toBeInTheDocument();
  });

  it("renders about badge", () => {
    render(<AboutPage />);
    
    expect(screen.getByText("About GraphAI")).toBeInTheDocument();
  });
});
