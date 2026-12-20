import {
  addLine,
  removeLine,
  setQuantity as applyQuantity,
  type CartLine,
} from "./cart";

/**
 * Pequeño store externo del carrito, leído con `useSyncExternalStore`.
 *
 * Es la forma idiomática de exponer a React un estado client-only y persistido:
 * el snapshot es vacío en el servidor y se hidrata en el cliente, así que no hay
 * setState dentro de un efecto ni desajuste de hidratación. El store es un
 * singleton — hay exactamente un carrito por app.
 */

const STORAGE_KEY = "giunti.cart.v1";
const EMPTY: readonly CartLine[] = [];

let lines: readonly CartLine[] = EMPTY;
const listeners = new Set<() => void>();

// Se hidrata una vez, de forma síncrona, al cargar el módulo en el navegador.
if (typeof window !== "undefined") {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) lines = JSON.parse(raw) as CartLine[];
  } catch {
    // Almacenamiento corrupto o no disponible → se empieza vacío.
  }
}

function commit(next: readonly CartLine[]): void {
  lines = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Se ignoran fallos de escritura (p. ej. almacenamiento deshabilitado/lleno).
  }
  listeners.forEach((listener) => listener());
}

export const cartStore = {
  subscribe(listener: () => void): () => void {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  /** Snapshot de cliente (referencia estable entre mutaciones). */
  getSnapshot: (): readonly CartLine[] => lines,
  /** Snapshot de servidor — siempre un carrito vacío. */
  getServerSnapshot: (): readonly CartLine[] => EMPTY,

  add: (productId: string) => commit(addLine(lines, productId)),
  setQuantity: (productId: string, quantity: number) =>
    commit(applyQuantity(lines, productId, quantity)),
  remove: (productId: string) => commit(removeLine(lines, productId)),
  clear: () => commit(EMPTY),
};
