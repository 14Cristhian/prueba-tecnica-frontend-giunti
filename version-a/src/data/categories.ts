import type { Category, CategoryId } from "@/types/catalog";

/**
 * Categorías del catálogo. El filtro especial "tutti" vive en la capa de UI, no
 * aquí, porque es una preocupación de vista (mostrar todo), no una categoría real.
 */
export const CATEGORIES: readonly Category[] = [
  {
    id: "clinica-neuropsicologia",
    label: "Clinica e Neuropsicologia",
    description:
      "Strumenti per la valutazione clinica, cognitiva e neuropsicologica.",
  },
  {
    id: "scuola-eta-evolutiva",
    label: "Scuola ed Età evolutiva",
    description:
      "Test e protocolli per l'apprendimento e lo sviluppo in età evolutiva.",
  },
  {
    id: "lavoro-organizzazioni",
    label: "Lavoro e Organizzazioni",
    description:
      "Assessment per selezione, sviluppo e benessere nelle organizzazioni.",
  },
  {
    id: "formazione",
    label: "Formazione",
    description:
      "Corsi e percorsi di aggiornamento accreditati per professionisti.",
  },
] as const;

const CATEGORY_BY_ID: ReadonlyMap<CategoryId, Category> = new Map(
  CATEGORIES.map((category) => [category.id, category]),
);

export function getCategory(id: CategoryId): Category | undefined {
  return CATEGORY_BY_ID.get(id);
}
