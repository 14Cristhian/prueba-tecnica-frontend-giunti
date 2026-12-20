import { describe, expect, it } from "@jest/globals";

import {
  countByCategory,
  filterProducts,
  sortProducts,
} from "@/features/catalog/lib/filter";
import type { Product } from "@/types/catalog";

/** Factory mínima de productos para tests enfocados y legibles. */
function makeProduct(overrides: Partial<Product> & { id: string }): Product {
  return {
    kind: "test",
    name: "Strumento",
    summary: "",
    categoryId: "clinica-neuropsicologia",
    format: "digitale",
    author: "Autore",
    price: { originalCents: 1000, finalCents: 1000 },
    image: { src: "", alt: "" },
    ...overrides,
  };
}

const PRODUCTS: Product[] = [
  makeProduct({
    id: "a",
    name: "Scala dell'Umore",
    categoryId: "clinica-neuropsicologia",
    price: { originalCents: 1000, finalCents: 900 },
  }),
  makeProduct({
    id: "b",
    name: "Profilo Età evolutiva",
    categoryId: "scuola-eta-evolutiva",
    author: "Dott.ssa Rossi",
    price: { originalCents: 2000, finalCents: 2000 },
    featured: true,
  }),
  makeProduct({
    id: "c",
    name: "Indice Organizzativo",
    categoryId: "lavoro-organizzazioni",
    price: { originalCents: 500, finalCents: 500 },
  }),
];

describe("filterProducts", () => {
  it("devuelve todo con categoría 'tutti' y búsqueda vacía", () => {
    expect(filterProducts(PRODUCTS, { category: "tutti", query: "" })).toHaveLength(
      3,
    );
  });

  it("filtra por categoría", () => {
    const result = filterProducts(PRODUCTS, {
      category: "scuola-eta-evolutiva",
      query: "",
    });
    expect(result.map((p) => p.id)).toEqual(["b"]);
  });

  it("coincide por nombre, sin distinguir mayúsculas ni acentos", () => {
    const result = filterProducts(PRODUCTS, {
      category: "tutti",
      query: "eta",
    });
    expect(result.map((p) => p.id)).toEqual(["b"]);
  });

  it("también coincide por autor", () => {
    const result = filterProducts(PRODUCTS, {
      category: "tutti",
      query: "rossi",
    });
    expect(result.map((p) => p.id)).toEqual(["b"]);
  });

  it("combina categoría y búsqueda (AND)", () => {
    const result = filterProducts(PRODUCTS, {
      category: "clinica-neuropsicologia",
      query: "organizzativo",
    });
    expect(result).toEqual([]);
  });
});

describe("sortProducts", () => {
  it("ordena por precio final ascendente", () => {
    const result = sortProducts(PRODUCTS, "prezzo-asc");
    expect(result.map((p) => p.id)).toEqual(["c", "a", "b"]);
  });

  it("ordena por precio final descendente", () => {
    const result = sortProducts(PRODUCTS, "prezzo-desc");
    expect(result.map((p) => p.id)).toEqual(["b", "a", "c"]);
  });

  it("pone primero los destacados en 'rilevanza'", () => {
    const result = sortProducts(PRODUCTS, "rilevanza");
    expect(result[0].id).toBe("b");
  });

  it("no muta la entrada", () => {
    const before = PRODUCTS.map((p) => p.id);
    sortProducts(PRODUCTS, "prezzo-asc");
    expect(PRODUCTS.map((p) => p.id)).toEqual(before);
  });
});

describe("countByCategory", () => {
  it("cuenta productos por categoría e incluye 'tutti'", () => {
    const counts = countByCategory(PRODUCTS);
    expect(counts.tutti).toBe(3);
    expect(counts["clinica-neuropsicologia"]).toBe(1);
    expect(counts["scuola-eta-evolutiva"]).toBe(1);
  });
});
