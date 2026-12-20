"use client";

import { SearchX } from "lucide-react";

import { Button, SectionHeading } from "@/components/ui";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { useCatalog } from "../catalog-context";
import { CategoryFilter } from "./CategoryFilter";
import { ProductGrid } from "./ProductGrid";
import { SortSelect } from "./SortSelect";

export function Catalog() {
  const { results, all, reset } = useCatalog();

  return (
    <section id="catalogo" className="scroll-mt-24 py-16 sm:py-20 lg:py-24">
      <Container className="flex flex-col gap-10">
        <div className="flex flex-col gap-6">
          <Reveal>
            <SectionHeading
              index="02"
              eyebrow="Catalogo"
              title="Test e percorsi di formazione"
              description="Filtra per area di interesse o cerca per nome. Ogni strumento è selezionato per la pratica professionale."
            />
          </Reveal>
          <CategoryFilter />
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p aria-live="polite" className="text-sm font-medium text-ink-soft">
              {results.length === all.length
                ? `${all.length} risultati`
                : `${results.length} di ${all.length} risultati`}
            </p>
            <SortSelect />
          </div>
        </div>

        {results.length > 0 ? (
          <ProductGrid products={results} />
        ) : (
          <EmptyState onReset={reset} />
        )}
      </Container>
    </section>
  );
}

function EmptyState({ onReset }: { onReset: () => void }) {
  return (
    <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-line-strong bg-white/60 px-6 py-16 text-center">
      <span className="grid size-14 place-items-center rounded-full bg-primary-50 text-primary-500">
        <SearchX className="size-7" aria-hidden />
      </span>
      <div className="flex flex-col gap-1">
        <h3 className="font-display text-xl font-semibold text-ink">
          Nessun risultato
        </h3>
        <p className="max-w-sm text-ink-soft">
          Non abbiamo trovato strumenti per questa ricerca. Prova con un altro
          termine o reimposta i filtri.
        </p>
      </div>
      <Button variant="outline" onClick={onReset}>
        Reimposta i filtri
      </Button>
    </div>
  );
}
