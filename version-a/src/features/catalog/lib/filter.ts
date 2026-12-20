import type { CategoryId, Product } from "@/types/catalog";

/** Un id de categoría real o el pseudo-filtro "mostrar todo". */
export type CategorySelection = CategoryId | "tutti";

export interface CatalogFilters {
  readonly query: string;
  readonly category: CategorySelection;
}

/** Minúsculas y sin diacríticos, para que "età" coincida con "eta". */
function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

/**
 * Filtro puro y síncrono del catálogo — el único lugar donde se decide "qué es
 * visible". Libre de React para que sea trivial de testear.
 *
 * Un producto coincide si pertenece a la categoría seleccionada (o "tutti")
 * Y su nombre o autor contiene la búsqueda normalizada.
 */
export function filterProducts(
  products: readonly Product[],
  { query, category }: CatalogFilters,
): Product[] {
  const normalizedQuery = normalize(query);

  return products.filter((product) => {
    const matchesCategory =
      category === "tutti" || product.categoryId === category;
    if (!matchesCategory) return false;

    if (normalizedQuery.length === 0) return true;

    return (
      normalize(product.name).includes(normalizedQuery) ||
      normalize(product.author).includes(normalizedQuery)
    );
  });
}

/** Opciones de orden que ofrece la barra del catálogo. */
export type SortKey = "rilevanza" | "prezzo-asc" | "prezzo-desc";

/**
 * Ordena una lista de productos sin mutar la entrada. "rilevanza" mantiene el
 * orden editorial pero pone primero los destacados; los órdenes por precio usan
 * el precio final (con descuento).
 */
export function sortProducts(
  products: readonly Product[],
  sort: SortKey,
): Product[] {
  const copy = [...products];
  switch (sort) {
    case "prezzo-asc":
      return copy.sort(
        (a, b) => a.price.finalCents - b.price.finalCents,
      );
    case "prezzo-desc":
      return copy.sort(
        (a, b) => b.price.finalCents - a.price.finalCents,
      );
    case "rilevanza":
    default:
      return copy.sort(
        (a, b) => Number(b.featured ?? false) - Number(a.featured ?? false),
      );
  }
}

/** Cuenta productos por categoría para los chips de filtro (incluye "tutti"). */
export function countByCategory(
  products: readonly Product[],
): Record<CategorySelection, number> {
  const counts = { tutti: products.length } as Record<
    CategorySelection,
    number
  >;
  for (const product of products) {
    counts[product.categoryId] = (counts[product.categoryId] ?? 0) + 1;
  }
  return counts;
}
