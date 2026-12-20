import { describe, expect, it } from "@jest/globals";

import type { Product } from "@/types/catalog";
import {
  countByCategory,
  filterProducts,
  sortProducts,
} from "./filter";

/** Minimal product factory for focused, readable tests. */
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
  it("returns everything for category 'tutti' and an empty query", () => {
    expect(filterProducts(PRODUCTS, { category: "tutti", query: "" })).toHaveLength(
      3,
    );
  });

  it("filters by category", () => {
    const result = filterProducts(PRODUCTS, {
      category: "scuola-eta-evolutiva",
      query: "",
    });
    expect(result.map((p) => p.id)).toEqual(["b"]);
  });

  it("matches the query by name, case- and accent-insensitively", () => {
    const result = filterProducts(PRODUCTS, {
      category: "tutti",
      query: "eta",
    });
    expect(result.map((p) => p.id)).toEqual(["b"]);
  });

  it("also matches by author", () => {
    const result = filterProducts(PRODUCTS, {
      category: "tutti",
      query: "rossi",
    });
    expect(result.map((p) => p.id)).toEqual(["b"]);
  });

  it("combines category and query (AND)", () => {
    const result = filterProducts(PRODUCTS, {
      category: "clinica-neuropsicologia",
      query: "organizzativo",
    });
    expect(result).toEqual([]);
  });
});

describe("sortProducts", () => {
  it("sorts by ascending final price", () => {
    const result = sortProducts(PRODUCTS, "prezzo-asc");
    expect(result.map((p) => p.id)).toEqual(["c", "a", "b"]);
  });

  it("sorts by descending final price", () => {
    const result = sortProducts(PRODUCTS, "prezzo-desc");
    expect(result.map((p) => p.id)).toEqual(["b", "a", "c"]);
  });

  it("surfaces featured items first for 'rilevanza'", () => {
    const result = sortProducts(PRODUCTS, "rilevanza");
    expect(result[0].id).toBe("b");
  });

  it("does not mutate the input", () => {
    const before = PRODUCTS.map((p) => p.id);
    sortProducts(PRODUCTS, "prezzo-asc");
    expect(PRODUCTS.map((p) => p.id)).toEqual(before);
  });
});

describe("countByCategory", () => {
  it("counts products per category and includes 'tutti'", () => {
    const counts = countByCategory(PRODUCTS);
    expect(counts.tutti).toBe(3);
    expect(counts["clinica-neuropsicologia"]).toBe(1);
    expect(counts["scuola-eta-evolutiva"]).toBe(1);
  });
});
