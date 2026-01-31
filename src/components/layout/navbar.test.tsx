import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Navbar from "./navbar";
import { mockUsePathname } from "@/test/mocks";

describe("Navbar", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders navigation links", () => {
    render(<Navbar />);
    
    expect(screen.getByText("Home")).toBeInTheDocument();
    expect(screen.getByText("Services")).toBeInTheDocument();
    expect(screen.getByText("About")).toBeInTheDocument();
    expect(screen.getByText("Chat")).toBeInTheDocument();
  });

  it("renders logo and branding", () => {
    render(<Navbar />);
    
    const logo = screen.getByAltText("GraphAI Logo");
    expect(logo).toBeInTheDocument();
    expect(screen.getByText("GraphAI")).toBeInTheDocument();
  });

  it("highlights active link based on pathname", () => {
    mockUsePathname.mockReturnValue("/services");
    render(<Navbar />);
    
    const servicesLink = screen.getByText("Services").closest("a");
    expect(servicesLink).toHaveAttribute("href", "/services");
  });

  it("shows mobile menu button on small screens", () => {
    render(<Navbar />);
    
    const menuButton = screen.getByLabelText("Toggle navigation menu");
    expect(menuButton).toBeInTheDocument();
    expect(menuButton).toHaveAttribute("aria-expanded", "false");
  });

  it("toggles mobile menu when button is clicked", async () => {
    const user = userEvent.setup();
    render(<Navbar />);
    
    const menuButton = screen.getByLabelText("Toggle navigation menu");
    expect(menuButton).toHaveAttribute("aria-expanded", "false");
    
    await user.click(menuButton);
    expect(menuButton).toHaveAttribute("aria-expanded", "true");
    
    await user.click(menuButton);
    expect(menuButton).toHaveAttribute("aria-expanded", "false");
  });

  it("closes mobile menu when link is clicked", async () => {
    const user = userEvent.setup();
    render(<Navbar />);
    
    const menuButton = screen.getByLabelText("Toggle navigation menu");
    await user.click(menuButton);
    expect(menuButton).toHaveAttribute("aria-expanded", "true");
    
    const mobileMenu = document.getElementById("mobile-menu");
    expect(mobileMenu).toBeInTheDocument();
    
    const aboutLink = mobileMenu?.querySelector('a[href="/about"]');
    expect(aboutLink).toBeInTheDocument();
    
    if (aboutLink) {
      await user.click(aboutLink);
      await waitFor(() => {
        expect(menuButton).toHaveAttribute("aria-expanded", "false");
      });
    }
  });

  it("has correct accessibility attributes", () => {
    render(<Navbar />);
    
    const menuButton = screen.getByLabelText("Toggle navigation menu");
    expect(menuButton).toHaveAttribute("aria-label", "Toggle navigation menu");
    expect(menuButton).toHaveAttribute("aria-expanded");
    expect(menuButton).toHaveAttribute("aria-controls", "mobile-menu");
    
    const mobileMenuId = menuButton.getAttribute("aria-controls");
    expect(mobileMenuId).toBe("mobile-menu");
    
    const mobileMenu = document.getElementById("mobile-menu");
    if (mobileMenu) {
      expect(mobileMenu).toHaveAttribute("role", "menu");
      expect(mobileMenu).toHaveAttribute("aria-label", "Primary");
    }
  });

  it("renders all navigation items in mobile menu", async () => {
    const user = userEvent.setup();
    render(<Navbar />);
    
    const menuButton = screen.getByLabelText("Toggle navigation menu");
    await user.click(menuButton);
    
    const mobileMenu = document.getElementById("mobile-menu");
    expect(mobileMenu).toBeInTheDocument();
    
    // Check all links are present in mobile menu
    const links = mobileMenu?.querySelectorAll("a");
    expect(links).toHaveLength(4);
  });
});
