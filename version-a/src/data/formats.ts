import type { ProductFormat } from "@/types/catalog";

interface FormatMeta {
  readonly label: string;
  /** Clase de fondo de Tailwind para el punto indicador del badge. */
  readonly dot: string;
}

/**
 * Metadatos de presentación de cada formato de entrega (etiquetas en italiano).
 * Los formatos se distinguen por un único punto de color dentro de un chip por
 * lo demás monocromático — una señal sistemática, no un fondo saturado por tag.
 */
export const FORMAT_META: Readonly<Record<ProductFormat, FormatMeta>> = {
  cartaceo: { label: "Cartaceo", dot: "bg-amber-500" },
  digitale: { label: "Digitale", dot: "bg-primary-500" },
  "corso-online": { label: "Corso online", dot: "bg-accent-500" },
  "in-presenza": { label: "In presenza", dot: "bg-violet-500" },
} as const;
