import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ChatPage from "./chat-page";

const mockFetch = vi.fn();
global.fetch = mockFetch;

describe("ChatPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders initial bot message", () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ status: "online" }),
    });

    render(<ChatPage />);
    
    expect(
      screen.getByText(/Hi! I'm GraphAI Assistant/i)
    ).toBeInTheDocument();
  });

  it("displays connection status indicator", async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ status: "online" }),
    });

    render(<ChatPage />);
    
    await waitFor(() => {
      expect(screen.getByText("Online")).toBeInTheDocument();
    }, { timeout: 10000 });
  }, 30000);

  it("shows checking status initially", () => {
    mockFetch.mockImplementation(() => new Promise(() => {}));
    
    render(<ChatPage />);
    
    expect(screen.getByText("Connecting...")).toBeInTheDocument();
  });

  it("shows offline status when API is unavailable", async () => {
    mockFetch.mockResolvedValueOnce({
      ok: false,
      json: async () => ({ status: "offline" }),
    });

    render(<ChatPage />);
    
    await waitFor(() => {
      expect(screen.getByText("Offline")).toBeInTheDocument();
    }, { timeout: 10000 });
  }, 30000);

  it("allows user to type and send messages", async () => {
    const user = userEvent.setup({ delay: null });
    
    mockFetch
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ status: "online" }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ answer: "Test response" }),
      });

    render(<ChatPage />);
    
    await waitFor(() => {
      expect(screen.getByPlaceholderText(/Ask about fraud/i)).toBeInTheDocument();
    }, { timeout: 10000 });

    const input = screen.getByPlaceholderText(/Ask about fraud/i);
    const sendButton = screen.getByLabelText("Send message");

    await user.type(input, "Test question");
    await user.click(sendButton);

    await waitFor(() => {
      expect(screen.getByText("Test question")).toBeInTheDocument();
      expect(screen.getByText("Test response")).toBeInTheDocument();
    }, { timeout: 10000 });
  }, 30000);

  it("shows typing indicator during API call", async () => {
    const user = userEvent.setup({ delay: null });
    
    let resolveFetch: (value: unknown) => void;
    const fetchPromise = new Promise((resolve) => {
      resolveFetch = resolve;
    });

    mockFetch
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ status: "online" }),
      })
      .mockReturnValueOnce(fetchPromise);

    render(<ChatPage />);
    
    await waitFor(() => {
      expect(screen.getByPlaceholderText(/Ask about fraud/i)).toBeInTheDocument();
    }, { timeout: 10000 });

    const input = screen.getByPlaceholderText(/Ask about fraud/i);
    const sendButton = screen.getByLabelText("Send message");

    await user.type(input, "Test question");
    await user.click(sendButton);

    // Check for typing indicator
    await waitFor(() => {
      const typingIndicator = document.querySelector('[role="log"]');
      expect(typingIndicator).toBeInTheDocument();
    }, { timeout: 10000 });

    // Resolve the fetch
    resolveFetch!({
      ok: true,
      json: async () => ({ answer: "Response" }),
    });

    await waitFor(() => {
      expect(screen.getByText("Response")).toBeInTheDocument();
    }, { timeout: 10000 });
  }, 30000);

  it("handles API errors gracefully", async () => {
    const user = userEvent.setup({ delay: null });
    
    mockFetch
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ status: "online" }),
      })
      .mockRejectedValueOnce(new Error("Network error"));

    render(<ChatPage />);
    
    await waitFor(() => {
      expect(screen.getByPlaceholderText(/Ask about fraud/i)).toBeInTheDocument();
    }, { timeout: 10000 });

    const input = screen.getByPlaceholderText(/Ask about fraud/i);
    const sendButton = screen.getByLabelText("Send message");

    await user.type(input, "Test question");
    await user.click(sendButton);

    await waitFor(() => {
      expect(
        screen.getByText(/Sorry, something went wrong/i)
      ).toBeInTheDocument();
    }, { timeout: 10000 });
  }, 30000);

  it("prevents sending empty messages", async () => {
    const user = userEvent.setup({ delay: null });
    
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ status: "online" }),
    });

    render(<ChatPage />);
    
    await waitFor(() => {
      expect(screen.getByPlaceholderText(/Ask about fraud/i)).toBeInTheDocument();
    }, { timeout: 10000 });

    const sendButton = screen.getByLabelText("Send message");
    expect(sendButton).toBeDisabled();

    const input = screen.getByPlaceholderText(/Ask about fraud/i);
    await user.type(input, "   "); // Only whitespace
    expect(sendButton).toBeDisabled();
  }, 30000);

  it("enforces max length on input", () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ status: "online" }),
    });

    render(<ChatPage />);
    
    const input = screen.getByPlaceholderText(/Ask about fraud/i) as HTMLInputElement;
    expect(input).toHaveAttribute("maxLength", "1000");
  });

  it("displays suggested prompts", () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ status: "online" }),
    });

    render(<ChatPage />);
    
    expect(screen.getByText(/Suggested prompts/i)).toBeInTheDocument();
    expect(
      screen.getByText(/How does GraphAI detect connected fraud rings/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/What makes GraphRAG more explainable/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Show me a supply chain risk example/i)
    ).toBeInTheDocument();
  });

  it("sends message on Enter key press", async () => {
    const user = userEvent.setup({ delay: null });
    
    mockFetch
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ status: "online" }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ answer: "Response" }),
      });

    render(<ChatPage />);
    
    await waitFor(() => {
      expect(screen.getByPlaceholderText(/Ask about fraud/i)).toBeInTheDocument();
    }, { timeout: 10000 });

    const input = screen.getByPlaceholderText(/Ask about fraud/i);
    await user.type(input, "Test question{Enter}");

    await waitFor(() => {
      expect(screen.getByText("Test question")).toBeInTheDocument();
    }, { timeout: 10000 });
  }, 30000);

  it("polls health check every 30 seconds", async () => {
    vi.useFakeTimers();
    mockFetch.mockResolvedValue({
      ok: true,
      json: async () => ({ status: "online" }),
    });

    render(<ChatPage />);
    
    // Wait for initial call - need to flush promises
    await vi.runOnlyPendingTimersAsync();
    await Promise.resolve(); // Allow fetch to complete
    
    expect(mockFetch).toHaveBeenCalled();
    const initialCallCount = mockFetch.mock.calls.length;

    // Fast-forward 30 seconds to trigger interval
    vi.advanceTimersByTime(30000);
    await vi.runOnlyPendingTimersAsync();
    await Promise.resolve(); // Allow fetch to complete

    // Should have made another call
    expect(mockFetch.mock.calls.length).toBeGreaterThan(initialCallCount);
    
    vi.useRealTimers();
  }, 10000);
});
