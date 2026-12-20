import type { Price } from "@/types/catalog";

/** Instancias de formato italianas (se crean una vez y se reutilizan). */
const EUR_FORMATTER = new Intl.NumberFormat("it-IT", {
  style: "currency",
  currency: "EUR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
  // El CLDR italiano omite el separador de miles en números de 4 cifras
  // (minimumGroupingDigits = 2). El ejemplo de la prueba "1.250,00 €" lo espera,
  // así que forzamos el agrupamiento en cada millar.
  useGrouping: "always",
});

const DATE_FORMATTER = new Intl.DateTimeFormat("it-IT", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

/**
 * Formatea un valor dado en céntimos de euro según las convenciones italianas.
 * @example formatCurrency(125000) // "1.250,00 €"
 */
export function formatCurrency(cents: number): string {
  return EUR_FORMATTER.format(cents / 100);
}

/**
 * Formatea una fecha ISO (YYYY-MM-DD) en la forma larga italiana.
 * @example formatDate("2026-03-10") // "10 marzo 2026"
 */
export function formatDate(isoDate: string): string {
  // Se parsea como fecha sin hora para evitar desfases de zona horaria.
  const [year, month, day] = isoDate.split("-").map(Number);
  return DATE_FORMATTER.format(new Date(year, month - 1, day));
}

/** Indica si un precio tiene un descuento activo. */
export function hasDiscount(price: Price): boolean {
  return price.finalCents < price.originalCents;
}

/**
 * Descuento como porcentaje redondeado y positivo (0 si no hay oferta).
 * @example discountPercent({ originalCents: 125000, finalCents: 99900 }) // 20
 */
export function discountPercent(price: Price): number {
  if (!hasDiscount(price) || price.originalCents === 0) return 0;
  const ratio = 1 - price.finalCents / price.originalCents;
  return Math.round(ratio * 100);
}
