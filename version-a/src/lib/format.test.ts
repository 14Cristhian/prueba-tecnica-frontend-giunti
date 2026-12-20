import { describe, expect, it } from "@jest/globals";

import {
  discountPercent,
  formatCurrency,
  formatDate,
  hasDiscount,
} from "./format";

/** Intl inserts a non-breaking space before the € sign; normalise to a space. */
const normalizeSpaces = (value: string): string =>
  value.replace(/\s/g, " ");

describe("format helpers", () => {
  describe("formatCurrency", () => {
    it("formats cents using Italian conventions (thousands dot, decimal comma)", () => {
      expect(normalizeSpaces(formatCurrency(125000))).toBe("1.250,00 €");
    });

    it("always shows two decimals", () => {
      expect(normalizeSpaces(formatCurrency(37800))).toBe("378,00 €");
    });
  });

  describe("formatDate", () => {
    it("formats an ISO date in the Italian long form", () => {
      expect(formatDate("2026-03-10")).toBe("10 marzo 2026");
    });

    it("is not affected by timezone drift", () => {
      expect(formatDate("2026-01-01")).toBe("1 gennaio 2026");
    });
  });

  describe("hasDiscount / discountPercent", () => {
    it("detects an active discount", () => {
      expect(hasDiscount({ originalCents: 1000, finalCents: 800 })).toBe(true);
      expect(hasDiscount({ originalCents: 1000, finalCents: 1000 })).toBe(false);
    });

    it("computes a rounded discount percentage", () => {
      expect(discountPercent({ originalCents: 125000, finalCents: 99900 })).toBe(
        20,
      );
    });

    it("returns 0 when there is no discount", () => {
      expect(discountPercent({ originalCents: 1000, finalCents: 1000 })).toBe(0);
    });
  });
});
