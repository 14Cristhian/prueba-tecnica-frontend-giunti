"use client";

import { createContext, useContext, useMemo, useState } from "react";

import type { Product } from "@/types/catalog";
import {
  countByCategory,
  filterProducts,
  sortProducts,
  type CategorySelection,
  type SortKey,
} from "./lib/filter";

interface CatalogContextValue {
  /** Catálogo completo, sin filtrar (estable). */
  readonly all: readonly Product[];
  /** Productos que coinciden con la búsqueda + categoría actuales. */
  readonly results: readonly Product[];
  readonly query: string;
  readonly category: CategorySelection;
  readonly sort: SortKey;
  readonly counts: Record<CategorySelection, number>;
  setQuery: (query: string) => void;
  setCategory: (category: CategorySelection) => void;
  setSort: (sort: SortKey) => void;
  reset: () => void;
}

const CatalogContext = createContext<CatalogContextValue | null>(null);

interface CatalogProviderProps {
  products: readonly Product[];
  children: React.ReactNode;
}

/**
 * Posee el estado client-side del catálogo (búsqueda + categoría + orden) y
 * deriva los resultados visibles. El filtrado ocurre aquí una vez; el buscador
 * del header y la grilla leen de esta única fuente de verdad — sin recargas.
 */
export function CatalogProvider({ products, children }: CatalogProviderProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategorySelection>("tutti");
  const [sort, setSort] = useState<SortKey>("rilevanza");

  const results = useMemo(
    () => sortProducts(filterProducts(products, { query, category }), sort),
    [products, query, category, sort],
  );

  const counts = useMemo(() => countByCategory(products), [products]);

  const value = useMemo<CatalogContextValue>(
    () => ({
      all: products,
      results,
      query,
      category,
      sort,
      counts,
      setQuery,
      setCategory,
      setSort,
      reset: () => {
        setQuery("");
        setCategory("tutti");
        setSort("rilevanza");
      },
    }),
    [products, results, query, category, sort, counts],
  );

  return (
    <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>
  );
}

/** Accede al estado del catálogo. Debe usarse dentro de un `CatalogProvider`. */
export function useCatalog(): CatalogContextValue {
  const context = useContext(CatalogContext);
  if (!context) {
    throw new Error("useCatalog must be used within a <CatalogProvider>.");
  }
  return context;
}
