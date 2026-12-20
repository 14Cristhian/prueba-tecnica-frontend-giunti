"use client";

import { Search, X } from "lucide-react";

import { cn } from "@/lib/cn";
import { useCatalog } from "../catalog-context";

interface SearchBoxProps {
  id?: string;
  className?: string;
  placeholder?: string;
}

/**
 * Catalogue search input. Lives in the header but drives the grid through the
 * shared catalogue context — typing filters the products instantly.
 */
export function SearchBox({
  id = "catalog-search",
  className,
  placeholder = "Cerca test o corsi…",
}: SearchBoxProps) {
  const { query, setQuery } = useCatalog();

  return (
    <div className={cn("relative", className)}>
      <Search
        className="pointer-events-none absolute top-1/2 left-3.5 size-4.5 -translate-y-1/2 text-ink-faint"
        aria-hidden
      />
      <label htmlFor={id} className="sr-only">
        Cerca nel catalogo
      </label>
      <input
        id={id}
        type="search"
        role="searchbox"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder={placeholder}
        autoComplete="off"
        className={cn(
          "h-11 w-full rounded-full border border-line bg-white/80 pr-10 pl-10 text-sm text-ink",
          "placeholder:text-ink-faint transition-colors duration-200",
          "hover:border-line-strong focus:border-accent-500 focus:bg-white focus:outline-none",
          "focus:ring-4 focus:ring-accent-500/15",
          // Hide the native clear affordance; we provide our own.
          "[&::-webkit-search-cancel-button]:appearance-none",
        )}
      />
      {query.length > 0 ? (
        <button
          type="button"
          onClick={() => setQuery("")}
          aria-label="Cancella la ricerca"
          className="absolute top-1/2 right-3 grid size-6 -translate-y-1/2 place-items-center rounded-full text-ink-faint transition-colors hover:bg-primary-50 hover:text-primary-700"
        >
          <X className="size-4" aria-hidden />
        </button>
      ) : null}
    </div>
  );
}
