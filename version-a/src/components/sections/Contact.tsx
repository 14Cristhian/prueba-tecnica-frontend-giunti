import { Clock, Mail, MapPin, Phone } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { SectionHeading } from "@/components/ui";
import { Container } from "@/components/ui/Container";
import { SITE } from "@/config/site";
import { ContactForm } from "@/features/contact/components/ContactForm";
import { ContactMap } from "@/features/contact/components/ContactMap";

interface ContactDetail {
  readonly icon: LucideIcon;
  readonly label: string;
  readonly value: string;
  readonly href?: string;
}

const CONTACT_DETAILS: readonly ContactDetail[] = [
  { icon: Mail, label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
  { icon: Phone, label: "Telefono", value: SITE.phone, href: `tel:${SITE.phone}` },
  { icon: MapPin, label: "Sede", value: SITE.address },
  { icon: Clock, label: "Orari", value: SITE.hours },
];

export function Contact() {
  return (
    <section
      id="contatti"
      className="scroll-mt-24 border-t border-line bg-surface-subtle py-16 sm:py-20 lg:py-24"
    >
      <Container className="flex flex-col gap-12 lg:gap-16">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* Info */}
          <div className="flex flex-col gap-8">
          <SectionHeading
            index="03"
            eyebrow="Contatti"
            title="Parliamo del tuo progetto"
            description="Hai bisogno di supporto nella scelta degli strumenti o vuoi informazioni sui percorsi di formazione? Scrivici."
          />
          <ul className="flex flex-col gap-5">
            {CONTACT_DETAILS.map((detail) => {
              const Icon = detail.icon;
              const content = (
                <>
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary-50 text-primary-600">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span className="flex flex-col">
                    <span className="text-sm text-ink-faint">
                      {detail.label}
                    </span>
                    <span className="font-medium text-ink">{detail.value}</span>
                  </span>
                </>
              );

              return (
                <li key={detail.label}>
                  {detail.href ? (
                    <a
                      href={detail.href}
                      className="flex items-center gap-4 rounded-xl transition-colors hover:text-primary-700"
                    >
                      {content}
                    </a>
                  ) : (
                    <div className="flex items-center gap-4">{content}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

          {/* Form */}
          <ContactForm />
        </div>

        {/* Location map */}
        <ContactMap />
      </Container>
    </section>
  );
}
