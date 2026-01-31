import { describe, it, expect, beforeEach, afterEach } from "vitest";

describe("sitemap.ts", () => {
  const originalEnv = process.env;

  beforeEach(() => {
    process.env = { ...originalEnv };
  });

  afterEach(() => {
    process.env = originalEnv;
  });

  it("generates sitemap with all routes", async () => {
    const sitemap = (await import("./sitemap")).default;
    const result = sitemap();

    expect(result).toBeInstanceOf(Array);
    expect(result.length).toBe(4);
    
    const urls = result.map((item) => item.url);
    expect(urls).toContainEqual(expect.stringContaining("/"));
    expect(urls).toContainEqual(expect.stringContaining("/about"));
    expect(urls).toContainEqual(expect.stringContaining("/services"));
    expect(urls).toContainEqual(expect.stringContaining("/chat"));
  });

  it("sets correct priorities", async () => {
    const sitemap = (await import("./sitemap")).default;
    const result = sitemap();

    // Find home route - it should end with just the base URL (ends with /)
    const homeRoute = result.find((item) => {
      const url = item.url;
      // Check if it's the home route (ends with / and no path after domain)
      return url.match(/^https?:\/\/[^/]+\/?$/);
    });
    expect(homeRoute).toBeDefined();
    expect(homeRoute?.priority).toBe(1);

    const otherRoutes = result.filter((item) => {
      const url = item.url;
      return !url.match(/^https?:\/\/[^/]+\/?$/);
    });
    otherRoutes.forEach((route) => {
      expect(route.priority).toBe(0.7);
    });
  });

  it("sets correct changeFrequency", async () => {
    const sitemap = (await import("./sitemap")).default;
    const result = sitemap();

    result.forEach((item) => {
      expect(item.changeFrequency).toBe("monthly");
    });
  });

  it("uses correct base URL from env", async () => {
    process.env.NEXT_PUBLIC_SITE_URL = "https://example.com";
    
    const sitemap = (await import("./sitemap")).default;
    const result = sitemap();

    result.forEach((item) => {
      expect(item.url).toMatch(/^https:\/\/example\.com/);
    });
  });

  it("uses default base URL when env is not set", async () => {
    delete process.env.NEXT_PUBLIC_SITE_URL;
    
    const sitemap = (await import("./sitemap")).default;
    const result = sitemap();

    result.forEach((item) => {
      expect(item.url).toMatch(/^http:\/\/localhost:3000/);
    });
  });

  it("includes lastModified date", async () => {
    const sitemap = (await import("./sitemap")).default;
    const result = sitemap();

    result.forEach((item) => {
      expect(item.lastModified).toBeInstanceOf(Date);
    });
  });
});
