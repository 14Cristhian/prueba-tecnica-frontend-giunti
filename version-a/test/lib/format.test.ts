import { describe, expect, it } from "@jest/globals";

import {
  discountPercent,
  formatCurrency,
  formatDate,
  hasDiscount,
} from "@/lib/format";

/** Intl inserta un espacio no separable antes del €; se normaliza a espacio. */
const normalizeSpaces = (value: string): string =>
  value.replace(/\s/g, " ");

describe("format helpers", () => {
  describe("formatCurrency", () => {
    it("formatea céntimos con convención italiana (punto de miles, coma decimal)", () => {
      expect(normalizeSpaces(formatCurrency(125000))).toBe("1.250,00 €");
    });

    it("siempre muestra dos decimales", () => {
      expect(normalizeSpaces(formatCurrency(37800))).toBe("378,00 €");
    });
  });

  describe("formatDate", () => {
    it("formatea una fecha ISO en forma larga italiana", () => {
      expect(formatDate("2026-03-10")).toBe("10 marzo 2026");
    });

    it("no se ve afectada por la zona horaria", () => {
      expect(formatDate("2026-01-01")).toBe("1 gennaio 2026");
    });
  });

  describe("hasDiscount / discountPercent", () => {
    it("detecta un descuento activo", () => {
      expect(hasDiscount({ originalCents: 1000, finalCents: 800 })).toBe(true);
      expect(hasDiscount({ originalCents: 1000, finalCents: 1000 })).toBe(false);
    });

    it("calcula el porcentaje de descuento redondeado", () => {
      expect(discountPercent({ originalCents: 125000, finalCents: 99900 })).toBe(
        20,
      );
    });

    it("devuelve 0 cuando no hay descuento", () => {
      expect(discountPercent({ originalCents: 1000, finalCents: 1000 })).toBe(0);
    });
  });
});
