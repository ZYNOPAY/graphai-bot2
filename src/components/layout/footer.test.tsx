import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Footer from "./footer";

describe("Footer", () => {
  it("renders copyright with current year", () => {
    render(<Footer />);
    
    const currentYear = new Date().getFullYear();
    expect(screen.getByText(new RegExp(`© ${currentYear}`))).toBeInTheDocument();
  });

  it("renders social media links", () => {
    render(<Footer />);
    
    const twitterLink = screen.getByLabelText("Follow GraphAI on X (Twitter)");
    expect(twitterLink).toBeInTheDocument();
    expect(twitterLink).toHaveAttribute("href", "https://twitter.com/graphAIq");
    expect(twitterLink).toHaveAttribute("target", "_blank");
    expect(twitterLink).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("renders email links", () => {
    render(<Footer />);
    
    const emailLink = screen.getByLabelText("Email GraphAI");
    expect(emailLink).toBeInTheDocument();
    expect(emailLink).toHaveAttribute("href", "mailto:contact@graphai.com");

    const enquiryLink = screen.getByLabelText("Email GraphAI Enquiries");
    expect(enquiryLink).toBeInTheDocument();
    expect(enquiryLink).toHaveAttribute("href", "mailto:enquiry@graphai.com.ng");
  });

  it("renders phone links", () => {
    render(<Footer />);
    
    const ukPhone = screen.getByLabelText("Call GraphAI UK");
    expect(ukPhone).toBeInTheDocument();
    expect(ukPhone).toHaveAttribute("href", "tel:+447780634777");

    const ukPhoneAlt = screen.getByLabelText("Call GraphAI UK Alt");
    expect(ukPhoneAlt).toBeInTheDocument();
    expect(ukPhoneAlt).toHaveAttribute("href", "tel:+447506365737");

    const ngPhone = screen.getByLabelText("Call GraphAI Nigeria");
    expect(ngPhone).toBeInTheDocument();
    expect(ngPhone).toHaveAttribute("href", "tel:+2348107887657");
  });

  it("has correct accessibility attributes", () => {
    render(<Footer />);
    
    const twitterLink = screen.getByLabelText("Follow GraphAI on X (Twitter)");
    expect(twitterLink).toHaveAttribute("aria-label", "Follow GraphAI on X (Twitter)");
    
    const emailLink = screen.getByLabelText("Email GraphAI");
    expect(emailLink).toHaveAttribute("aria-label", "Email GraphAI");
  });

  it("displays section headers and contact info", () => {
    render(<Footer />);
    
    expect(screen.getByText("GraphAI")).toBeInTheDocument();
    expect(screen.getByText("Email")).toBeInTheDocument();
    expect(screen.getByText("Phone")).toBeInTheDocument();
    expect(screen.getByText("contact@graphai.com")).toBeInTheDocument();
    expect(screen.getByText("enquiry@graphai.com.ng")).toBeInTheDocument();
    expect(screen.getByText("+44 778 063 4777")).toBeInTheDocument();
    expect(screen.getByText("+44 750 636 5737")).toBeInTheDocument();
    expect(screen.getByText("+234 810 788 7657")).toBeInTheDocument();
  });
});
