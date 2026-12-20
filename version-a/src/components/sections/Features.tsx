import {
  GraduationCap,
  Headset,
  ShieldCheck,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

import { SectionHeading } from "@/components/ui";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

interface Feature {
  readonly icon: LucideIcon;
  readonly title: string;
  readonly description: string;
}

const FEATURES: readonly Feature[] = [
  {
    icon: ShieldCheck,
    title: "Validità scientifica",
    description:
      "Strumenti con standard psicometrici solidi, taratura aggiornata e documentazione completa.",
  },
  {
    icon: GraduationCap,
    title: "Formazione accreditata",
    description:
      "Corsi e workshop con docenti esperti per aggiornare la tua pratica professionale.",
  },
  {
    icon: Headset,
    title: "Supporto dedicato",
    description:
      "Un team specializzato ti affianca nella scelta e nell'uso corretto degli strumenti.",
  },
  {
    icon: TrendingUp,
    title: "Risultati affidabili",
    description:
      "Scoring chiaro e report interpretativi che facilitano la restituzione al paziente.",
  },
];

/** Verifiable credentials that lend the section substance. */
const CREDENTIALS: readonly string[] = [
  "Oltre 75 anni di ricerca nella valutazione psicologica",
  "Quotata su Euronext Growth Milan",
  "Presente in Europa e America Latina",
];

export function Features() {
  return (
    <section
      id="risorse"
      className="scroll-mt-28 border-b border-line bg-surface-muted py-16 sm:py-20 lg:py-28"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial intro */}
          <Reveal className="lg:col-span-5">
            <div className="flex flex-col gap-8 lg:sticky lg:top-28">
              <SectionHeading
                index="01"
                eyebrow="Perché Giunti"
                title="Oltre 75 anni al servizio di chi lavora con le persone"
                description="Un patrimonio di ricerca psicometrica messo a disposizione della pratica clinica, scolastica e organizzativa."
              />
              <ul className="flex flex-col gap-3 border-t border-line pt-6">
                {CREDENTIALS.map((credential) => (
                  <li
                    key={credential}
                    className="flex items-start gap-3 text-[0.9375rem] text-ink-soft"
                  >
                    <span
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-accent-500"
                      aria-hidden
                    />
                    {credential}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Value pillars */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
              {FEATURES.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <li
                    key={feature.title}
                    className="group relative flex flex-col gap-5 bg-surface p-7 transition-colors duration-300 ease-[var(--ease-out-soft)] hover:bg-surface-subtle"
                  >
                    {/* Accent rule that draws in on hover — a quiet editorial cue. */}
                    <span
                      aria-hidden
                      className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-accent-500 transition-transform duration-300 ease-[var(--ease-out-soft)] group-hover:scale-x-100"
                    />
                    <div className="flex items-center justify-between">
                      <span className="grid size-11 place-items-center rounded-xl bg-primary-50 text-primary-600 transition-colors duration-300 group-hover:bg-primary-100">
                        <Icon className="size-5.5" strokeWidth={1.75} aria-hidden />
                      </span>
                      <span className="font-display text-xs font-semibold text-ink-faint tabular-nums">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <div className="flex flex-col gap-2">
                      <h3 className="font-display text-lg font-bold text-ink">
                        {feature.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-ink-soft">
                        {feature.description}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
