import Image from "next/image";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

const TRUST_STATS = [
  { value: "75+", label: "anni di ricerca" },
  { value: "120+", label: "strumenti validati" },
  { value: "15", label: "Paesi serviti" },
] as const;

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-line bg-surface-muted"
      aria-labelledby="hero-title"
    >
      {/* Soft wash that fades the brand tint into the page canvas. */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-canvas"
      />

      <Container className="relative grid items-center gap-12 py-16 lg:grid-cols-12 lg:gap-10 lg:py-24">
        {/* Copy */}
        <Reveal className="flex flex-col items-start gap-7 lg:col-span-6">
          <span className="inline-flex items-center gap-3 text-xs font-semibold tracking-[0.1em] text-primary-600 uppercase">
            <span className="h-px w-8 bg-primary-400" aria-hidden />
            Catalogo test e formazione
          </span>

          <h1
            id="hero-title"
            className="font-display text-[2.5rem] leading-[1.05] font-extrabold tracking-[-0.03em] text-balance text-ink sm:text-5xl lg:text-[3.5rem]"
          >
            La valutazione psicologica che i professionisti scelgono
            <span className="text-accent-500">.</span>
          </h1>

          <p className="max-w-xl text-lg leading-relaxed text-pretty text-ink-soft">
            Test validati e percorsi di formazione per psicologi e professionisti
            della salute. Strumenti affidabili per la pratica clinica, scolastica
            e organizzativa.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button href="#catalogo" variant="primary" size="lg">
              Esplora il catalogo
              <ArrowRight className="size-4.5" aria-hidden />
            </Button>
            <Button href="#contatti" variant="outline" size="lg">
              Richiedi una consulenza
            </Button>
          </div>

          {/* Trust indicators, divided by hairlines */}
          <dl className="mt-3 flex items-stretch gap-6 sm:gap-8">
            {TRUST_STATS.map((stat, index) => (
              <div
                key={stat.label}
                className={
                  index > 0
                    ? "border-l border-line-strong pl-6 sm:pl-8"
                    : undefined
                }
              >
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-display text-2xl font-bold text-primary-700 tabular-nums sm:text-3xl">
                  {stat.value}
                </dd>
                <span className="text-sm text-ink-soft">{stat.label}</span>
              </div>
            ))}
          </dl>
        </Reveal>

        {/* Visual */}
        <Reveal delay={0.15} y={24} className="lg:col-span-6 lg:pl-6">
          <figure className="relative overflow-hidden rounded-2xl border border-line bg-surface shadow-md">
            <div className="relative aspect-[5/4]">
              <Image
                src="https://images.unsplash.com/photo-1579165466949-3180a3d056d5?auto=format&fit=crop&w=1100&q=70"
                alt="Professionista della salute mentale durante una sessione di valutazione"
                fill
                priority
                sizes="(max-width: 1024px) 92vw, 46vw"
                className="object-cover"
              />
              {/* Caption bar sits inside the frame — editorial, not a floating chip. */}
              <figcaption className="absolute inset-x-0 bottom-0 flex items-center gap-2.5 bg-gradient-to-t from-primary-950/80 to-transparent px-5 pt-12 pb-4 text-sm font-medium text-white">
                <span className="size-1.5 rounded-full bg-accent-400" aria-hidden />
                Strumenti validati secondo standard scientifici
              </figcaption>
            </div>
          </figure>
        </Reveal>
      </Container>
    </section>
  );
}
