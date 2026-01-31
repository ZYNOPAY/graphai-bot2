import { describe, it, expect } from "vitest";
import {
  homeHighlights,
  homeStats,
  homeSuccessStats,
  homeClients,
} from "./home";
import type { Highlight, Stat, SuccessStat, ClientStory } from "../types";

describe("home constants", () => {
  describe("homeHighlights", () => {
    it("exports array of highlights", () => {
      expect(Array.isArray(homeHighlights)).toBe(true);
      expect(homeHighlights.length).toBeGreaterThan(0);
    });

    it("has correct type structure", () => {
      homeHighlights.forEach((highlight) => {
        expect(highlight).toHaveProperty("title");
        expect(highlight).toHaveProperty("description");
        expect(typeof highlight.title).toBe("string");
        expect(typeof highlight.description).toBe("string");
      });
    });

    it("matches Highlight type", () => {
      const highlight: Highlight = homeHighlights[0];
      expect(highlight).toBeDefined();
    });

    it("contains required fields", () => {
      homeHighlights.forEach((highlight) => {
        expect(highlight.title).toBeTruthy();
        expect(highlight.description).toBeTruthy();
      });
    });
  });

  describe("homeStats", () => {
    it("exports array of stats", () => {
      expect(Array.isArray(homeStats)).toBe(true);
      expect(homeStats.length).toBeGreaterThan(0);
    });

    it("has correct type structure", () => {
      homeStats.forEach((stat) => {
        expect(stat).toHaveProperty("label");
        expect(stat).toHaveProperty("value");
        expect(typeof stat.label).toBe("string");
        expect(typeof stat.value).toBe("string");
      });
    });

    it("matches Stat type", () => {
      const stat: Stat = homeStats[0];
      expect(stat).toBeDefined();
    });

    it("contains required fields", () => {
      homeStats.forEach((stat) => {
        expect(stat.label).toBeTruthy();
        expect(stat.value).toBeTruthy();
      });
    });
  });

  describe("homeSuccessStats", () => {
    it("exports array of success stats", () => {
      expect(Array.isArray(homeSuccessStats)).toBe(true);
      expect(homeSuccessStats.length).toBeGreaterThan(0);
    });

    it("has correct type structure", () => {
      homeSuccessStats.forEach((stat) => {
        expect(stat).toHaveProperty("value");
        expect(stat).toHaveProperty("label");
        expect(typeof stat.value).toBe("string");
        expect(typeof stat.label).toBe("string");
      });
    });

    it("matches SuccessStat type", () => {
      const stat: SuccessStat = homeSuccessStats[0];
      expect(stat).toBeDefined();
    });

    it("contains required fields", () => {
      homeSuccessStats.forEach((stat) => {
        expect(stat.value).toBeTruthy();
        expect(stat.label).toBeTruthy();
      });
    });
  });

  describe("homeClients", () => {
    it("exports array of client stories", () => {
      expect(Array.isArray(homeClients)).toBe(true);
      expect(homeClients.length).toBeGreaterThan(0);
    });

    it("has correct type structure", () => {
      homeClients.forEach((client) => {
        expect(client).toHaveProperty("name");
        expect(client).toHaveProperty("description");
        expect(typeof client.name).toBe("string");
        expect(typeof client.description).toBe("string");
      });
    });

    it("matches ClientStory type", () => {
      const client: ClientStory = homeClients[0];
      expect(client).toBeDefined();
    });

    it("contains required fields", () => {
      homeClients.forEach((client) => {
        expect(client.name).toBeTruthy();
        expect(client.description).toBeTruthy();
      });
    });
  });
});
