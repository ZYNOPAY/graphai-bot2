import { describe, it, expect, beforeEach, afterEach } from "vitest";

describe("robots.ts", () => {
  const originalEnv = process.env;

  beforeEach(() => {
    process.env = { ...originalEnv };
  });

  afterEach(() => {
    process.env = originalEnv;
  });

  it("generates correct robots.txt structure", async () => {
    const robots = (await import("./robots")).default;
    const result = robots();

    expect(result).toHaveProperty("rules");
    expect(result.rules).toHaveProperty("userAgent", "*");
    expect(result.rules).toHaveProperty("allow", "/");
  });

  it("uses correct base URL from env", async () => {
    process.env.NEXT_PUBLIC_SITE_URL = "https://example.com";
    
    const robots = (await import("./robots")).default;
    const result = robots();

    expect(result.sitemap).toBe("https://example.com/sitemap.xml");
  });

  it("uses default base URL when env is not set", async () => {
    delete process.env.NEXT_PUBLIC_SITE_URL;
    
    const robots = (await import("./robots")).default;
    const result = robots();

    expect(result.sitemap).toBe("http://localhost:3000/sitemap.xml");
  });

  it("includes sitemap reference", async () => {
    const robots = (await import("./robots")).default;
    const result = robots();

    expect(result).toHaveProperty("sitemap");
    expect(result.sitemap).toContain("sitemap.xml");
  });
});
