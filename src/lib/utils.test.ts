import { describe, it, expect } from "vitest";
import { cn } from "./utils";

describe("cn utility function", () => {
  it("merges class names correctly", () => {
    expect(cn("foo", "bar")).toBe("foo bar");
  });

    it("handles clsx inputs properly", () => {
      const condition = false;
      const conditionTrue = true;
      expect(cn("foo", condition && "bar", "baz")).toBe("foo baz");
      expect(cn("foo", conditionTrue && "bar")).toBe("foo bar");
      expect(cn(null, undefined, "foo")).toBe("foo");
    });

  it("resolves Tailwind conflicts", () => {
    // Tailwind merge should resolve conflicts - last one wins
    expect(cn("px-2", "px-4")).toBe("px-4");
    expect(cn("text-red-500", "text-blue-500")).toBe("text-blue-500");
  });

  it("handles undefined/null/empty inputs", () => {
    expect(cn(undefined)).toBe("");
    expect(cn(null)).toBe("");
    expect(cn("")).toBe("");
    expect(cn(undefined, null, "")).toBe("");
  });

    it("handles arrays", () => {
      const condition = false;
      expect(cn(["foo", "bar"])).toBe("foo bar");
      expect(cn(["foo", condition && "bar", "baz"])).toBe("foo baz");
    });

  it("handles objects", () => {
    expect(cn({ foo: true, bar: false })).toBe("foo");
    expect(cn({ foo: true, bar: true })).toBe("foo bar");
  });

  it("handles mixed inputs", () => {
    expect(cn("foo", ["bar", "baz"], { qux: true })).toBe("foo bar baz qux");
    expect(cn("px-2", "px-4", "text-red-500")).toBe("px-4 text-red-500");
  });

    it("handles conditional classes", () => {
      const isActive = true;
      const isDisabled = false;
      const activeClass = isActive ? "active" : "";
      const disabledClass = isDisabled ? "disabled" : "";
      expect(cn("base", activeClass, disabledClass)).toBe("base active");
    });
});
