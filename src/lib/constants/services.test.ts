import { describe, it, expect } from "vitest";
import {
  serviceHighlights,
  serviceList,
  serviceUseCaseGroups,
} from "./services";
import type {
  Highlight,
  ServiceItem,
  UseCaseGroup,
  UseCaseItem,
} from "../types";

describe("services constants", () => {
  describe("serviceHighlights", () => {
    it("exports array of highlights", () => {
      expect(Array.isArray(serviceHighlights)).toBe(true);
      expect(serviceHighlights.length).toBeGreaterThan(0);
    });

    it("has correct type structure", () => {
      serviceHighlights.forEach((highlight) => {
        expect(highlight).toHaveProperty("title");
        expect(highlight).toHaveProperty("description");
        expect(typeof highlight.title).toBe("string");
        expect(typeof highlight.description).toBe("string");
      });
    });

    it("matches Highlight type", () => {
      const highlight: Highlight = serviceHighlights[0];
      expect(highlight).toBeDefined();
    });

    it("contains required fields", () => {
      serviceHighlights.forEach((highlight) => {
        expect(highlight.title).toBeTruthy();
        expect(highlight.description).toBeTruthy();
      });
    });
  });

  describe("serviceList", () => {
    it("exports array of services", () => {
      expect(Array.isArray(serviceList)).toBe(true);
      expect(serviceList.length).toBeGreaterThan(0);
    });

    it("has correct type structure", () => {
      serviceList.forEach((service) => {
        expect(service).toHaveProperty("title");
        expect(service).toHaveProperty("description");
        expect(typeof service.title).toBe("string");
        expect(typeof service.description).toBe("string");
      });
    });

    it("matches ServiceItem type", () => {
      const service: ServiceItem = serviceList[0];
      expect(service).toBeDefined();
    });

    it("contains required fields", () => {
      serviceList.forEach((service) => {
        expect(service.title).toBeTruthy();
        expect(service.description).toBeTruthy();
      });
    });
  });

  describe("serviceUseCaseGroups", () => {
    it("exports array of use case groups", () => {
      expect(Array.isArray(serviceUseCaseGroups)).toBe(true);
      expect(serviceUseCaseGroups.length).toBeGreaterThan(0);
    });

    it("has correct type structure", () => {
      serviceUseCaseGroups.forEach((group) => {
        expect(group).toHaveProperty("title");
        expect(group).toHaveProperty("items");
        expect(typeof group.title).toBe("string");
        expect(Array.isArray(group.items)).toBe(true);
      });
    });

    it("matches UseCaseGroup type", () => {
      const group: UseCaseGroup = serviceUseCaseGroups[0];
      expect(group).toBeDefined();
    });

    it("contains required fields", () => {
      serviceUseCaseGroups.forEach((group) => {
        expect(group.title).toBeTruthy();
        expect(group.items.length).toBeGreaterThan(0);
      });
    });

    it("has correct nested structure for items", () => {
      serviceUseCaseGroups.forEach((group) => {
        group.items.forEach((item) => {
          expect(item).toHaveProperty("title");
          expect(item).toHaveProperty("description");
          expect(typeof item.title).toBe("string");
          expect(typeof item.description).toBe("string");

          if (item.bullets) {
            expect(Array.isArray(item.bullets)).toBe(true);
            item.bullets.forEach((bullet) => {
              expect(typeof bullet).toBe("string");
            });
          }
        });
      });
    });

    it("matches UseCaseItem type for nested items", () => {
      const group = serviceUseCaseGroups[0];
      const item: UseCaseItem = group.items[0];
      expect(item).toBeDefined();
    });

    it("validates nested structures", () => {
      serviceUseCaseGroups.forEach((group) => {
        expect(group.items.every((item) => item.title && item.description)).toBe(
          true
        );
      });
    });
  });
});
