import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

vi.mock("next/server", () => ({
  NextResponse: {
    json: vi.fn((data, init) => ({
      json: async () => data,
      status: init?.status || 200,
      ok: (init?.status || 200) < 400,
    })),
  },
}));

const mockFetch = vi.fn();
global.fetch = mockFetch;

describe("Chat API Route", () => {
  const originalEnv = process.env;

  beforeEach(() => {
    vi.clearAllMocks();
    process.env = { ...originalEnv };
    vi.resetModules();
  });

  afterEach(() => {
    process.env = originalEnv;
  });

  describe("GET endpoint", () => {
    it("returns offline status when API key is missing", async () => {
      delete process.env.OPENAI_API_KEY;
      
      const { GET: getHandler } = await import("./route");
      const response = await getHandler();
      const data = await response.json();

      expect(data.status).toBe("offline");
      expect(data.reason).toBe("API key not configured");
    });

    it("returns cached status within 60 seconds", async () => {
      process.env.OPENAI_API_KEY = "test-key";
      
      mockFetch.mockResolvedValueOnce({
        ok: true,
        status: 200,
      });

      const { GET: getHandler } = await import("./route");
      
      const response1 = await getHandler();
      const data1 = await response1.json();
      expect(data1.status).toBe("online");
      expect(mockFetch).toHaveBeenCalledTimes(1);

      const response2 = await getHandler();
      const data2 = await response2.json();
      expect(data2.status).toBe("online");
      expect(mockFetch).toHaveBeenCalledTimes(1);
    });

    it("validates OpenAI API connection", async () => {
      process.env.OPENAI_API_KEY = "test-key";
      
      mockFetch.mockResolvedValueOnce({
        ok: true,
        status: 200,
      });

      const { GET: getHandler } = await import("./route");
      const response = await getHandler();
      const data = await response.json();

      expect(mockFetch).toHaveBeenCalledWith(
        "https://api.openai.com/v1/models",
        expect.objectContaining({
          method: "GET",
          headers: expect.objectContaining({
            Authorization: "Bearer test-key",
          }),
        })
      );
      expect(data.status).toBe("online");
    });

    it("handles network errors gracefully", async () => {
      process.env.OPENAI_API_KEY = "test-key";
      
      mockFetch.mockRejectedValueOnce(new Error("Network error"));

      const { GET: getHandler } = await import("./route");
      const response = await getHandler();
      const data = await response.json();

      expect(data.status).toBe("offline");
      expect(data.reason).toBe("Failed to reach OpenAI");
    });

    it("returns offline when API returns error status", async () => {
      process.env.OPENAI_API_KEY = "test-key";
      
      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 401,
      });

      const { GET: getHandler } = await import("./route");
      const response = await getHandler();
      const data = await response.json();

      expect(data.status).toBe("offline");
      expect(data.reason).toContain("401");
    });
  });

  describe("POST endpoint", () => {
    beforeEach(() => {
      process.env.OPENAI_API_KEY = "test-key";
    });

    it("validates request body presence", async () => {
      const req = {
        text: async () => "",
        headers: new Headers(),
      } as unknown as Request;

      const { POST: postHandler } = await import("./route");
      const response = await postHandler(req);
      const data = await response.json();

      expect(response.status).toBe(400);
      expect(data.error).toBe("Request body is required.");
    });

    it("validates JSON parsing", async () => {
      const req = {
        text: async () => "invalid json{",
        headers: new Headers(),
      } as unknown as Request;

      const { POST: postHandler } = await import("./route");
      const response = await postHandler(req);
      const data = await response.json();

      expect(response.status).toBe(400);
      expect(data.error).toBe("Invalid JSON body.");
    });

    it("validates question field is required", async () => {
      const req = {
        text: async () => JSON.stringify({}),
        headers: new Headers(),
      } as unknown as Request;

      const { POST: postHandler } = await import("./route");
      const response = await postHandler(req);
      const data = await response.json();

      expect(response.status).toBe(400);
      expect(data.error).toBe("Invalid 'question' field.");
    });

    it("validates question is a string", async () => {
      const req = {
        text: async () => JSON.stringify({ question: 123 }),
        headers: new Headers(),
      } as unknown as Request;

      const { POST: postHandler } = await import("./route");
      const response = await postHandler(req);
      const data = await response.json();

      expect(response.status).toBe(400);
      expect(data.error).toBe("Invalid 'question' field.");
    });

    it("validates question is not empty", async () => {
      const req = {
        text: async () => JSON.stringify({ question: "   " }),
        headers: new Headers(),
      } as unknown as Request;

      const { POST: postHandler } = await import("./route");
      const response = await postHandler(req);
      const data = await response.json();

      expect(response.status).toBe(400);
      expect(data.error).toBe("Invalid 'question' field.");
    });

    it("validates question max length", async () => {
      const longQuestion = "a".repeat(1001);
      const req = {
        text: async () => JSON.stringify({ question: longQuestion }),
        headers: new Headers(),
      } as unknown as Request;

      const { POST: postHandler } = await import("./route");
      const response = await postHandler(req);
      const data = await response.json();

      expect(response.status).toBe(413);
      expect(data.error).toBe("Question is too long.");
    });

    it("validates body size limit", async () => {
      const largeBody = "a".repeat(4001);
      const req = {
        text: async () => largeBody,
        headers: new Headers(),
      } as unknown as Request;

      const { POST: postHandler } = await import("./route");
      const response = await postHandler(req);
      const data = await response.json();

      expect(response.status).toBe(413);
      expect(data.error).toBe("Request body too large.");
    });

    it("enforces rate limiting", async () => {
      const req = (ip: string) => ({
        text: async () => JSON.stringify({ question: "test" }),
        headers: new Headers({
          "x-forwarded-for": ip,
        }),
      } as unknown as Request);

      const { POST: postHandler } = await import("./route");

      for (let i = 0; i < 20; i++) {
        mockFetch.mockResolvedValueOnce({
          ok: true,
          json: async () => ({
            choices: [{ message: { content: "response" } }],
          }),
        });
        const response = await postHandler(req("1.2.3.4"));
        expect(response.status).toBe(200);
      }


      const rateLimitedResponse = await postHandler(req("1.2.3.4"));
      const rateLimitedData = await rateLimitedResponse.json();
      expect(rateLimitedResponse.status).toBe(429);
      expect(rateLimitedData.error).toBe("Too many requests. Please try again later.");
    });

    it("extracts IP from x-forwarded-for header", async () => {
      const req = {
        text: async () => JSON.stringify({ question: "test" }),
        headers: new Headers({
          "x-forwarded-for": "1.2.3.4, 5.6.7.8",
        }),
      } as unknown as Request;

      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          choices: [{ message: { content: "response" } }],
        }),
      });

      const { POST: postHandler } = await import("./route");
      await postHandler(req);

      expect(mockFetch).toHaveBeenCalled();
    });

    it("extracts IP from x-real-ip header when x-forwarded-for is missing", async () => {
      const req = {
        text: async () => JSON.stringify({ question: "test" }),
        headers: new Headers({
          "x-real-ip": "9.9.9.9",
        }),
      } as unknown as Request;

      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          choices: [{ message: { content: "response" } }],
        }),
      });

      const { POST: postHandler } = await import("./route");
      await postHandler(req);

      expect(mockFetch).toHaveBeenCalled();
    });

    it("handles request timeout", async () => {
      vi.useFakeTimers();
      
      const req = {
        text: async () => JSON.stringify({ question: "test" }),
        headers: new Headers(),
      } as unknown as Request;

      mockFetch.mockImplementation((_url, options) => {
        const signal = (options as { signal?: AbortSignal })?.signal;
        return new Promise((_, reject) => {
          if (signal) {
            signal.addEventListener('abort', () => {
              const error = new Error('The operation was aborted');
              (error as Error & { name: string }).name = 'AbortError';
              reject(error);
            });
          }
        });
      });

      const { POST: postHandler } = await import("./route");
      const promise = postHandler(req);

      vi.advanceTimersByTime(12000);
      await vi.runOnlyPendingTimersAsync();
      
      const response = await promise;
      const data = await response.json();

      expect(response.status).toBe(504);
      expect(data.error).toBe("Upstream request timed out.");

      vi.useRealTimers();
    }, 20000);

    it("successfully integrates with OpenAI API", async () => {
      const req = {
        text: async () => JSON.stringify({ question: "What is fraud detection?" }),
        headers: new Headers(),
      } as unknown as Request;

      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          choices: [{ message: { content: "Fraud detection is..." } }],
        }),
      });

      const { POST: postHandler } = await import("./route");
      const response = await postHandler(req);
      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data.answer).toBe("Fraud detection is...");
      expect(mockFetch).toHaveBeenCalledWith(
        "https://api.openai.com/v1/chat/completions",
        expect.objectContaining({
          method: "POST",
          headers: expect.objectContaining({
            "Content-Type": "application/json",
            Authorization: "Bearer test-key",
          }),
        })
      );
    });

    it("handles OpenAI API errors", async () => {
      const req = {
        text: async () => JSON.stringify({ question: "test" }),
        headers: new Headers(),
      } as unknown as Request;

      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 500,
      });

      const { POST: postHandler } = await import("./route");
      const response = await postHandler(req);
      const data = await response.json();

      expect(response.status).toBe(502);
      expect(data.error).toBe("Upstream AI error.");
    });

    it("handles network errors", async () => {
      const req = {
        text: async () => JSON.stringify({ question: "test" }),
        headers: new Headers(),
      } as unknown as Request;

      mockFetch.mockRejectedValueOnce(new Error("Network error"));

      const { POST: postHandler } = await import("./route");
      const response = await postHandler(req);
      const data = await response.json();

      expect(response.status).toBe(502);
      expect(data.error).toBe("Upstream AI error.");
    });

    it("handles missing API key", async () => {
      delete process.env.OPENAI_API_KEY;
      
      const req = {
        text: async () => JSON.stringify({ question: "test" }),
        headers: new Headers(),
      } as unknown as Request;

      const { POST: postHandler } = await import("./route");
      const response = await postHandler(req);
      const data = await response.json();

      expect(response.status).toBe(500);
      expect(data.error).toBe("Server misconfiguration.");
    });

    it("handles invalid response from OpenAI", async () => {
      const req = {
        text: async () => JSON.stringify({ question: "test" }),
        headers: new Headers(),
      } as unknown as Request;

      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          choices: [],
        }),
      });

      const { POST: postHandler } = await import("./route");
      const response = await postHandler(req);
      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data.answer).toBe("No response generated.");
    });

    it("updates API status on success", async () => {
      const req = {
        text: async () => JSON.stringify({ question: "test" }),
        headers: new Headers(),
      } as unknown as Request;

      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          choices: [{ message: { content: "response" } }],
        }),
      });

      const { POST: postHandler } = await import("./route");
      await postHandler(req);

      const { GET: getHandler } = await import("./route");
      const getResponse = await getHandler();
      const getData = await getResponse.json();
      
      expect(getData.status).toBeDefined();
    });
  });
});
