import { describe, expect, it } from "@jest/globals";

import {
  addLine,
  reconcile,
  removeLine,
  setQuantity,
  subtotalCents,
  totalQuantity,
  type CartLine,
} from "./cart";

describe("cart logic", () => {
  describe("addLine", () => {
    it("adds a new product with quantity 1 by default", () => {
      expect(addLine([], "a")).toEqual([{ productId: "a", quantity: 1 }]);
    });

    it("increments an existing product instead of duplicating it", () => {
      const lines: CartLine[] = [{ productId: "a", quantity: 2 }];
      expect(addLine(lines, "a")).toEqual([{ productId: "a", quantity: 3 }]);
    });

    it("does not mutate the input array", () => {
      const lines: CartLine[] = [{ productId: "a", quantity: 1 }];
      addLine(lines, "b");
      expect(lines).toEqual([{ productId: "a", quantity: 1 }]);
    });
  });

  describe("setQuantity", () => {
    it("updates the quantity of a line", () => {
      const lines: CartLine[] = [{ productId: "a", quantity: 1 }];
      expect(setQuantity(lines, "a", 4)).toEqual([
        { productId: "a", quantity: 4 },
      ]);
    });

    it("removes the line when quantity drops to 0 or below", () => {
      const lines: CartLine[] = [{ productId: "a", quantity: 1 }];
      expect(setQuantity(lines, "a", 0)).toEqual([]);
    });

    it("clamps the quantity to the maximum of 99", () => {
      const lines: CartLine[] = [{ productId: "a", quantity: 1 }];
      expect(setQuantity(lines, "a", 500)).toEqual([
        { productId: "a", quantity: 99 },
      ]);
    });
  });

  describe("removeLine", () => {
    it("removes only the targeted product", () => {
      const lines: CartLine[] = [
        { productId: "a", quantity: 1 },
        { productId: "b", quantity: 2 },
      ];
      expect(removeLine(lines, "a")).toEqual([{ productId: "b", quantity: 2 }]);
    });
  });

  describe("totalQuantity", () => {
    it("sums quantities across all lines", () => {
      const lines: CartLine[] = [
        { productId: "a", quantity: 2 },
        { productId: "b", quantity: 3 },
      ];
      expect(totalQuantity(lines)).toBe(5);
    });

    it("returns 0 for an empty cart", () => {
      expect(totalQuantity([])).toBe(0);
    });
  });

  describe("subtotalCents", () => {
    it("multiplies each line by its resolved price", () => {
      const lines: CartLine[] = [
        { productId: "a", quantity: 2 }, // 2 × 1000
        { productId: "b", quantity: 1 }, // 1 × 500
      ];
      const priceOf = (id: string) => (id === "a" ? 1000 : 500);
      expect(subtotalCents(lines, priceOf)).toBe(2500);
    });
  });

  describe("reconcile", () => {
    it("drops lines whose product id is unknown", () => {
      const lines: CartLine[] = [
        { productId: "a", quantity: 1 },
        { productId: "ghost", quantity: 1 },
      ];
      const known = new Set(["a"]);
      expect(reconcile(lines, known)).toEqual([{ productId: "a", quantity: 1 }]);
    });
  });
});
