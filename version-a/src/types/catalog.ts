/**
 * Modelo de dominio del catálogo de Giunti Psychometrics.
 *
 * Estos tipos son el contrato que comparten la capa de datos, la lógica de
 * filtrado y cada componente de UI. Mantenerlos independientes del framework
 * hace el catálogo fácil de razonar y de reemplazar por una API real.
 */

/** Formato físico / de entrega de un ítem del catálogo. */
export type ProductFormat =
  | "cartaceo"
  | "digitale"
  | "corso-online"
  | "in-presenza";

/** Tipo de ítem del catálogo — determina qué campos meta aplican. */
export type ProductKind = "test" | "corso";

/** Identificador estable de una categoría del catálogo. */
export type CategoryId =
  | "clinica-neuropsicologia"
  | "scuola-eta-evolutiva"
  | "lavoro-organizzazioni"
  | "formazione";

export interface Category {
  readonly id: CategoryId;
  readonly label: string;
  readonly description: string;
}

/** Precios en céntimos para evitar errores de coma flotante; se formatean al render. */
export interface Price {
  /** Precio de lista original, en céntimos de euro (p. ej. 125000 → 1.250,00 €). */
  readonly originalCents: number;
  /** Precio final tras descuento, en céntimos. Igual al original si no hay oferta. */
  readonly finalCents: number;
}

export interface Product {
  readonly id: string;
  readonly kind: ProductKind;
  readonly name: string;
  readonly summary: string;
  readonly categoryId: CategoryId;
  readonly format: ProductFormat;
  /** Autor (tests) o docente responsable (cursos). */
  readonly author: string;
  readonly price: Price;
  readonly image: {
    readonly src: string;
    readonly alt: string;
  };
  /**
   * Rango de edad de aplicación para los tests, p. ej. "6–16 anni".
   * Presente cuando `kind: "test"`.
   */
  readonly ageRange?: string;
  /**
   * Fecha ISO (YYYY-MM-DD) en la que empieza un curso.
   * Presente cuando `kind: "corso"`.
   */
  readonly startDate?: string;
  /** Marca opcional para destacar ítems en la grilla. */
  readonly featured?: boolean;
}
