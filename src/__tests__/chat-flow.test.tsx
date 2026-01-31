import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ChatPage from "@/components/features/chat/chat-page";

const mockFetch = vi.fn();
global.fetch = mockFetch;

describe("Chat Flow Integration", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("completes a full chat conversation flow", async () => {
    const user = userEvent.setup({ delay: null });

    mockFetch
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ status: "online" }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ answer: "Fraud detection uses graph patterns." }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ answer: "Compliance monitoring tracks data flows." }),
      });

    render(<ChatPage />);

    await waitFor(() => {
      expect(screen.getByPlaceholderText(/Ask about fraud/i)).toBeInTheDocument();
    }, { timeout: 10000 });

    const input = screen.getByPlaceholderText(/Ask about fraud/i);
    const sendButton = screen.getByLabelText("Send message");

    // First message
    await user.type(input, "How does fraud detection work?");
    await user.click(sendButton);

    await waitFor(() => {
      expect(screen.getByText("How does fraud detection work?")).toBeInTheDocument();
      expect(screen.getByText("Fraud detection uses graph patterns.")).toBeInTheDocument();
    }, { timeout: 10000 });

    // Second message
    await user.clear(input);
    await user.type(input, "What about compliance?");
    await user.click(sendButton);

    await waitFor(() => {
      expect(screen.getByText("What about compliance?")).toBeInTheDocument();
      expect(screen.getByText("Compliance monitoring tracks data flows.")).toBeInTheDocument();
    }, { timeout: 10000 });
  }, 30000);

  it("handles multiple messages in sequence", async () => {
    const user = userEvent.setup({ delay: null });

    mockFetch
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ status: "online" }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ answer: "Response 1" }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ answer: "Response 2" }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ answer: "Response 3" }),
      });

    render(<ChatPage />);

    await waitFor(() => {
      expect(screen.getByPlaceholderText(/Ask about fraud/i)).toBeInTheDocument();
    });

    const input = screen.getByPlaceholderText(/Ask about fraud/i);
    const sendButton = screen.getByLabelText("Send message");

    for (let i = 1; i <= 3; i++) {
      await user.clear(input);
      await user.type(input, `Message ${i}`);
      await user.click(sendButton);

      await waitFor(() => {
        expect(screen.getByText(`Message ${i}`)).toBeInTheDocument();
        expect(screen.getByText(`Response ${i}`)).toBeInTheDocument();
      });
    }

    expect(screen.getByText("Message 1")).toBeInTheDocument();
    expect(screen.getByText("Message 2")).toBeInTheDocument();
    expect(screen.getByText("Message 3")).toBeInTheDocument();
    expect(screen.getByText("Response 1")).toBeInTheDocument();
    expect(screen.getByText("Response 2")).toBeInTheDocument();
    expect(screen.getByText("Response 3")).toBeInTheDocument();
  });

  it("recovers from errors and continues conversation", async () => {
    const user = userEvent.setup({ delay: null });

    mockFetch
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ status: "online" }),
      })
      .mockRejectedValueOnce(new Error("Network error"))
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ answer: "Success after error" }),
      });

    render(<ChatPage />);

    await waitFor(() => {
      expect(screen.getByPlaceholderText(/Ask about fraud/i)).toBeInTheDocument();
    }, { timeout: 10000 });

    const input = screen.getByPlaceholderText(/Ask about fraud/i);
    const sendButton = screen.getByLabelText("Send message");

    // First message fails
    await user.type(input, "This will fail");
    await user.click(sendButton);

    await waitFor(() => {
      expect(screen.getByText("This will fail")).toBeInTheDocument();
      expect(screen.getByText(/Sorry, something went wrong/i)).toBeInTheDocument();
    }, { timeout: 10000 });

    // Second message succeeds
    await user.clear(input);
    await user.type(input, "This will work");
    await user.click(sendButton);

    await waitFor(() => {
      expect(screen.getByText("This will work")).toBeInTheDocument();
      expect(screen.getByText("Success after error")).toBeInTheDocument();
    }, { timeout: 10000 });
  }, 30000);

  it("maintains connection status during conversation", async () => {
    const user = userEvent.setup({ delay: null });

    mockFetch
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ status: "online" }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ answer: "Response" }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ status: "online" }),
      });

    render(<ChatPage />);

    await waitFor(() => {
      expect(screen.getByText("Online")).toBeInTheDocument();
    }, { timeout: 10000 });

    const input = screen.getByPlaceholderText(/Ask about fraud/i);
    const sendButton = screen.getByLabelText("Send message");

    await user.type(input, "Test message");
    await user.click(sendButton);

    await waitFor(() => {
      expect(screen.getByText("Online")).toBeInTheDocument();
    }, { timeout: 10000 });
  }, 30000);

  it("handles rapid message sending", async () => {
    const user = userEvent.setup({ delay: null });

    mockFetch
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ status: "online" }),
      })
      .mockResolvedValue({
        ok: true,
        json: async () => ({ answer: "Response" }),
      });

    render(<ChatPage />);

    await waitFor(() => {
      expect(screen.getByPlaceholderText(/Ask about fraud/i)).toBeInTheDocument();
    }, { timeout: 10000 });

    const input = screen.getByPlaceholderText(/Ask about fraud/i);
    const sendButton = screen.getByLabelText("Send message");

    await user.type(input, "Message 1");
    await user.click(sendButton);

    await waitFor(() => {
      expect(screen.getByText("Message 1")).toBeInTheDocument();
    }, { timeout: 10000 });

    await user.clear(input);
    await user.type(input, "Message 2");
    expect(sendButton).not.toBeDisabled();
  }, 30000);
});
