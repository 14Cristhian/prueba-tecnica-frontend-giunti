import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/layout/Logo";

export const metadata: Metadata = {
  title: "Pagina non trovata",
};

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col">
      <header className="border-b border-line">
        <Container className="flex h-18 items-center">
          <Logo priority />
        </Container>
      </header>

      <Container className="flex flex-1 flex-col items-center justify-center gap-6 py-20 text-center">
        <span className="font-display text-7xl font-extrabold tracking-[-0.03em] text-primary-600 tabular-nums sm:text-8xl">
          404
        </span>
        <div className="flex max-w-md flex-col gap-3">
          <h1 className="font-display text-2xl font-bold text-balance text-ink sm:text-3xl">
            Pagina non trovata
          </h1>
          <p className="text-pretty text-ink-soft">
            La pagina che cerchi non esiste o è stata spostata. Torna al catalogo
            per esplorare test e percorsi di formazione.
          </p>
        </div>
        <Button href="/" variant="primary" size="lg">
          <ArrowLeft className="size-4.5" aria-hidden />
          Torna alla home
        </Button>
      </Container>
    </main>
  );
}
