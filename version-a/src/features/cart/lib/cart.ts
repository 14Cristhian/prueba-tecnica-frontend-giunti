import type { Product } from "@/types/catalog";

/** Una línea del carrito: id de producto y su cantidad (≥ 1). */
export interface CartLine {
  readonly productId: string;
  readonly quantity: number;
}

const MAX_QUANTITY = 99;

const clampQuantity = (quantity: number): number =>
  Math.max(1, Math.min(MAX_QUANTITY, Math.trunc(quantity)));

/**
 * Operaciones puras del carrito. Todas son inmutables e independientes del
 * framework, lo que hace la lógica de compra trivial de testear y razonar; el
 * estado de React y la persistencia se montan encima en el contexto.
 */

/** Añade un producto (o lo incrementa si ya está presente). */
export function addLine(
  lines: readonly CartLine[],
  productId: string,
  quantity = 1,
): CartLine[] {
  const existing = lines.find((line) => line.productId === productId);
  if (existing) {
    return setQuantity(lines, productId, existing.quantity + quantity);
  }
  return [...lines, { productId, quantity: clampQuantity(quantity) }];
}

/** Elimina un producto por completo. */
export function removeLine(
  lines: readonly CartLine[],
  productId: string,
): CartLine[] {
  return lines.filter((line) => line.productId !== productId);
}

/** Fija una cantidad exacta; un valor ≤ 0 elimina la línea. */
export function setQuantity(
  lines: readonly CartLine[],
  productId: string,
  quantity: number,
): CartLine[] {
  if (quantity <= 0) return removeLine(lines, productId);
  return lines.map((line) =>
    line.productId === productId
      ? { ...line, quantity: clampQuantity(quantity) }
      : line,
  );
}

/** Número total de ítems en todas las líneas. */
export function totalQuantity(lines: readonly CartLine[]): number {
  return lines.reduce((sum, line) => sum + line.quantity, 0);
}

/**
 * Subtotal en céntimos de euro. Se inyecta un resolver `priceOf` para que
 * siga siendo puro e independiente del catálogo de productos.
 */
export function subtotalCents(
  lines: readonly CartLine[],
  priceOf: (productId: string) => number,
): number {
  return lines.reduce(
    (sum, line) => sum + priceOf(line.productId) * line.quantity,
    0,
  );
}

/** Descarta líneas cuyo producto ya no existe (p. ej. tras rehidratar). */
export function reconcile(
  lines: readonly CartLine[],
  knownIds: ReadonlySet<string>,
): CartLine[] {
  return lines.filter((line) => knownIds.has(line.productId));
}

/** Una línea del carrito unida a su producto, lista para mostrar. */
export interface CartEntry {
  readonly product: Product;
  readonly quantity: number;
  readonly lineTotalCents: number;
}
