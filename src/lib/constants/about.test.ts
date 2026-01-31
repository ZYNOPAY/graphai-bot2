import { describe, it, expect } from "vitest";
import { aboutValues } from "./about";
import type { ValueItem } from "../types";

describe("about constants", () => {
  describe("aboutValues", () => {
    it("exports array of values", () => {
      expect(Array.isArray(aboutValues)).toBe(true);
      expect(aboutValues.length).toBeGreaterThan(0);
    });

    it("has correct type structure", () => {
      aboutValues.forEach((value) => {
        expect(value).toHaveProperty("title");
        expect(value).toHaveProperty("description");
        expect(typeof value.title).toBe("string");
        expect(typeof value.description).toBe("string");
      });
    });

    it("matches ValueItem type", () => {
      const value: ValueItem = aboutValues[0];
      expect(value).toBeDefined();
    });

    it("contains required fields", () => {
      aboutValues.forEach((value) => {
        expect(value.title).toBeTruthy();
        expect(value.description).toBeTruthy();
      });
    });

    it("has expected number of values", () => {
      expect(aboutValues.length).toBe(3);
    });
  });
});
