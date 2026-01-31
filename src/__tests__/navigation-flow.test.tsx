import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Navbar from "@/components/layout/navbar";
import { mockUsePathname } from "@/test/mocks";

describe("Navigation Flow", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("allows user to navigate between pages", () => {
    mockUsePathname.mockReturnValue("/");
    render(<Navbar />);

    const homeLink = screen.getByText("Home").closest("a") as HTMLElement;
    const servicesLink = screen.getByText("Services").closest("a");
    const aboutLink = screen.getByText("About").closest("a");
    const chatLink = screen.getByText("Chat").closest("a");

    expect(homeLink).toHaveAttribute("href", "/");
    expect(servicesLink).toHaveAttribute("href", "/services");
    expect(aboutLink).toHaveAttribute("href", "/about");
    expect(chatLink).toHaveAttribute("href", "/chat");
  });

  it("updates active states correctly", () => {
    // Test home page active
    mockUsePathname.mockReturnValue("/");
    const { rerender } = render(<Navbar />);
    const homeLink = screen.getByText("Home").closest("a");
    expect(homeLink?.className).toContain("text-white");

    // Test services page active
    mockUsePathname.mockReturnValue("/services");
    rerender(<Navbar />);
    const servicesLink = screen.getByText("Services").closest("a");
    expect(servicesLink?.className).toContain("text-white");

    // Test about page active
    mockUsePathname.mockReturnValue("/about");
    rerender(<Navbar />);
    const aboutLink = screen.getByText("About").closest("a");
    expect(aboutLink?.className).toContain("text-white");

    // Test chat page active
    mockUsePathname.mockReturnValue("/chat");
    rerender(<Navbar />);
    const chatLink = screen.getByText("Chat").closest("a");
    expect(chatLink?.className).toContain("text-white");
  });

  it("mobile menu works across pages", async () => {
    const user = userEvent.setup();

    // Test on home page
    mockUsePathname.mockReturnValue("/");
    const { unmount } = render(<Navbar />);
    let menuButton = screen.getByLabelText("Toggle navigation menu");
    await user.click(menuButton);
    expect(menuButton).toHaveAttribute("aria-expanded", "true");

    // Test on services page - unmount and remount to reset state
    unmount();
    mockUsePathname.mockReturnValue("/services");
    const { unmount: unmount2 } = render(<Navbar />);
    menuButton = screen.getByLabelText("Toggle navigation menu");
    expect(menuButton).toHaveAttribute("aria-expanded", "false");
    await user.click(menuButton);
    expect(menuButton).toHaveAttribute("aria-expanded", "true");

    // Test menu closes when navigating
    const mobileMenu = document.getElementById("mobile-menu");
    const aboutLink = mobileMenu?.querySelector('a[href="/about"]');
    if (aboutLink) {
      await user.click(aboutLink);
      await waitFor(() => {
        expect(menuButton).toHaveAttribute("aria-expanded", "false");
      });
    }
    unmount2();
  });

  it("maintains navigation state across page changes", () => {
    const paths = ["/", "/services", "/about", "/chat"];

    paths.forEach((path) => {
      mockUsePathname.mockReturnValue(path);
      const { unmount } = render(<Navbar />);

      const activeLink = screen
        .getAllByRole("link")
        .find((link) => link.getAttribute("href") === path);
      expect(activeLink).toBeInTheDocument();

      unmount();
    });
  });
});
