"use client";

import { ArrowUpDown } from "lucide-react";

import { useCatalog } from "../catalog-context";
import type { SortKey } from "../lib/filter";

const OPTIONS: ReadonlyArray<{ value: SortKey; label: string }> = [
  { value: "rilevanza", label: "Rilevanza" },
  { value: "prezzo-asc", label: "Prezzo crescente" },
  { value: "prezzo-desc", label: "Prezzo decrescente" },
];

/** Accessible native select for ordering the catalogue. */
export function SortSelect() {
  const { sort, setSort } = useCatalog();

  return (
    <div className="relative inline-flex items-center">
      <ArrowUpDown
        className="pointer-events-none absolute left-3 size-4 text-ink-faint"
        aria-hidden
      />
      <label htmlFor="catalog-sort" className="sr-only">
        Ordina per
      </label>
      <select
        id="catalog-sort"
        value={sort}
        onChange={(event) => setSort(event.target.value as SortKey)}
        className="h-10 appearance-none rounded-full border border-line bg-white pr-9 pl-9 text-sm font-medium text-ink transition-colors hover:border-line-strong focus:border-accent-500 focus:ring-4 focus:ring-accent-500/15 focus:outline-none"
      >
        {OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <svg
        className="pointer-events-none absolute right-3 size-4 text-ink-faint"
        viewBox="0 0 16 16"
        fill="none"
        aria-hidden
      >
        <path
          d="m4 6 4 4 4-4"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
