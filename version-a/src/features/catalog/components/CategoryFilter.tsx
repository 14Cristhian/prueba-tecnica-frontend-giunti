"use client";

import { CATEGORIES } from "@/data/categories";
import { cn } from "@/lib/cn";
import { useCatalog } from "../catalog-context";
import type { CategorySelection } from "../lib/filter";

interface FilterOption {
  readonly id: CategorySelection;
  readonly label: string;
}

/** "Tutti" first, then the real categories — the view-level option set. */
const OPTIONS: readonly FilterOption[] = [
  { id: "tutti", label: "Tutti" },
  ...CATEGORIES.map((category) => ({ id: category.id, label: category.label })),
];

export function CategoryFilter() {
  const { category, setCategory, counts } = useCatalog();

  return (
    <div
      role="group"
      aria-label="Filtra per categoria"
      className="flex flex-wrap gap-2.5"
    >
      {OPTIONS.map((option) => {
        const active = option.id === category;
        return (
          <button
            key={option.id}
            type="button"
            onClick={() => setCategory(option.id)}
            aria-pressed={active}
            className={cn(
              "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-[transform,background-color,border-color,color,box-shadow] duration-200 ease-[var(--ease-out-soft)] active:translate-y-px",
              active
                ? "border-primary-600 bg-primary-600 text-white shadow-sm"
                : "border-line bg-white text-ink-soft hover:border-primary-300 hover:bg-primary-50 hover:text-primary-700",
            )}
          >
            {option.label}
            <span
              className={cn(
                "rounded-full px-1.5 py-0.5 text-xs font-semibold tabular-nums",
                active ? "bg-white/20 text-white" : "bg-primary-50 text-primary-600",
              )}
            >
              {counts[option.id] ?? 0}
            </span>
          </button>
        );
      })}
    </div>
  );
}
