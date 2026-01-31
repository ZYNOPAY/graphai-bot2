import { render, type RenderOptions } from "@testing-library/react";
import { ReactElement } from "react";
import { vi } from "vitest";
import { mockUsePathname } from "./mocks";

/**
 * Render component with Next.js router context
 */
export function renderWithRouter(
  ui: ReactElement,
  pathname: string = "/",
  options?: Omit<RenderOptions, "wrapper">
) {
  mockUsePathname.mockReturnValue(pathname);
  return render(ui, options);
}

/**
 * Create a mock Request object for API route testing
 */
export function createMockRequest(
  method: string = "GET",
  body?: unknown,
  headers: Record<string, string> = {}
): Request {
  const requestHeaders = new Headers(headers);
  
  return {
    method,
    headers: requestHeaders,
    text: async () => (body ? JSON.stringify(body) : ""),
    json: async () => (body as Record<string, unknown>),
    clone: () => createMockRequest(method, body, headers),
  } as unknown as Request;
}

/**
 * Wait for an API call to complete
 */
export async function waitForApiCall(
  mockFetch: ReturnType<typeof vi.fn>,
  timeout: number = 5000
): Promise<void> {
  const startTime = Date.now();
  while (mockFetch.mock.calls.length === 0 && Date.now() - startTime < timeout) {
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
}
