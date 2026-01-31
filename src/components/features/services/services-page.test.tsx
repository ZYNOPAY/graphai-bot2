import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import ServicesPage from "./services-page";
import {
  serviceHighlights,
  serviceList,
  serviceUseCaseGroups,
} from "@/lib/constants/services";

describe("ServicesPage", () => {
  it("renders services page content", () => {
    render(<ServicesPage />);
    
    expect(
      screen.getByText(/Connected intelligence for modern enterprises/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/GraphAI powers connected data, advanced analytics/i)
    ).toBeInTheDocument();
  });

  it("displays service highlights", () => {
    render(<ServicesPage />);
    
    serviceHighlights.forEach((highlight) => {
      expect(screen.getByText(highlight.title)).toBeInTheDocument();
      expect(screen.getByText(highlight.description)).toBeInTheDocument();
    });
  });

  it("renders service list items", () => {
    render(<ServicesPage />);
    
    serviceList.forEach((service) => {
      const titleElements = screen.getAllByText(service.title);
      expect(titleElements.length).toBeGreaterThan(0);
      expect(screen.getByText(service.description)).toBeInTheDocument();
    });
  });

  it("displays use case groups", () => {
    render(<ServicesPage />);
    
    serviceUseCaseGroups.forEach((group) => {
      expect(screen.getByText(group.title)).toBeInTheDocument();
      
      group.items.forEach((item) => {
        const titleElements = screen.getAllByText(item.title);
        expect(titleElements.length).toBeGreaterThan(0);
        
        const descElements = screen.getAllByText(item.description);
        expect(descElements.length).toBeGreaterThan(0);
        
        if (item.bullets) {
          item.bullets.forEach((bullet) => {
            const bulletElements = screen.getAllByText(bullet);
            expect(bulletElements.length).toBeGreaterThan(0);
          });
        }
      });
    });
  });

  it("renders services badge", () => {
    render(<ServicesPage />);
    
    expect(screen.getByText("GraphAI Services")).toBeInTheDocument();
  });

  it("renders our services section", () => {
    render(<ServicesPage />);
    
    expect(screen.getByText("Our Services")).toBeInTheDocument();
    expect(
      screen.getByText(/High-impact services tailored for connected data/i)
    ).toBeInTheDocument();
  });

  it("renders GraphAI use cases section", () => {
    render(<ServicesPage />);
    
    expect(screen.getByText("GraphAI Use Cases")).toBeInTheDocument();
    expect(
      screen.getByText(/GraphAI enables organizations to unlock deeper insights/i)
    ).toBeInTheDocument();
  });

  it("renders why GraphAI section", () => {
    render(<ServicesPage />);
    
    expect(screen.getByText("Why GraphAI")).toBeInTheDocument();
    expect(
      screen.getByText(/GraphAI is a connected intelligence engine/i)
    ).toBeInTheDocument();
  });
});
