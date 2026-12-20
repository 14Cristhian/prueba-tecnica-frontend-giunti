import { describe, expect, it } from "@jest/globals";

import {
  addLine,
  reconcile,
  removeLine,
  setQuantity,
  subtotalCents,
  totalQuantity,
  type CartLine,
} from "@/features/cart/lib/cart";

describe("cart logic", () => {
  describe("addLine", () => {
    it("añade un producto nuevo con cantidad 1 por defecto", () => {
      expect(addLine([], "a")).toEqual([{ productId: "a", quantity: 1 }]);
    });

    it("incrementa un producto existente en vez de duplicarlo", () => {
      const lines: CartLine[] = [{ productId: "a", quantity: 2 }];
      expect(addLine(lines, "a")).toEqual([{ productId: "a", quantity: 3 }]);
    });

    it("no muta el array de entrada", () => {
      const lines: CartLine[] = [{ productId: "a", quantity: 1 }];
      addLine(lines, "b");
      expect(lines).toEqual([{ productId: "a", quantity: 1 }]);
    });
  });

  describe("setQuantity", () => {
    it("actualiza la cantidad de una línea", () => {
      const lines: CartLine[] = [{ productId: "a", quantity: 1 }];
      expect(setQuantity(lines, "a", 4)).toEqual([
        { productId: "a", quantity: 4 },
      ]);
    });

    it("elimina la línea cuando la cantidad baja a 0 o menos", () => {
      const lines: CartLine[] = [{ productId: "a", quantity: 1 }];
      expect(setQuantity(lines, "a", 0)).toEqual([]);
    });

    it("limita la cantidad al máximo de 99", () => {
      const lines: CartLine[] = [{ productId: "a", quantity: 1 }];
      expect(setQuantity(lines, "a", 500)).toEqual([
        { productId: "a", quantity: 99 },
      ]);
    });
  });

  describe("removeLine", () => {
    it("elimina solo el producto indicado", () => {
      const lines: CartLine[] = [
        { productId: "a", quantity: 1 },
        { productId: "b", quantity: 2 },
      ];
      expect(removeLine(lines, "a")).toEqual([{ productId: "b", quantity: 2 }]);
    });
  });

  describe("totalQuantity", () => {
    it("suma las cantidades de todas las líneas", () => {
      const lines: CartLine[] = [
        { productId: "a", quantity: 2 },
        { productId: "b", quantity: 3 },
      ];
      expect(totalQuantity(lines)).toBe(5);
    });

    it("devuelve 0 para un carrito vacío", () => {
      expect(totalQuantity([])).toBe(0);
    });
  });

  describe("subtotalCents", () => {
    it("multiplica cada línea por su precio resuelto", () => {
      const lines: CartLine[] = [
        { productId: "a", quantity: 2 }, // 2 × 1000
        { productId: "b", quantity: 1 }, // 1 × 500
      ];
      const priceOf = (id: string) => (id === "a" ? 1000 : 500);
      expect(subtotalCents(lines, priceOf)).toBe(2500);
    });
  });

  describe("reconcile", () => {
    it("descarta líneas cuyo id de producto es desconocido", () => {
      const lines: CartLine[] = [
        { productId: "a", quantity: 1 },
        { productId: "ghost", quantity: 1 },
      ];
      const known = new Set(["a"]);
      expect(reconcile(lines, known)).toEqual([{ productId: "a", quantity: 1 }]);
    });
  });
});
