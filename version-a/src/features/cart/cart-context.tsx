"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";

import type { Product } from "@/types/catalog";
import { cartStore } from "./lib/store";
import type { CartEntry } from "./lib/cart";

interface CartContextValue {
  readonly entries: readonly CartEntry[];
  readonly count: number;
  readonly subtotalCents: number;
  readonly isOpen: boolean;
  add: (productId: string) => void;
  setQuantity: (productId: string, quantity: number) => void;
  remove: (productId: string) => void;
  clear: () => void;
  open: () => void;
  close: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

interface CartProviderProps {
  products: readonly Product[];
  children: React.ReactNode;
}

export function CartProvider({ products, children }: CartProviderProps) {
  // Líneas del carrito persistidas, leídas de forma idiomática desde el store.
  const lines = useSyncExternalStore(
    cartStore.subscribe,
    cartStore.getSnapshot,
    cartStore.getServerSnapshot,
  );

  const [isOpen, setIsOpen] = useState(false);

  // Se indexan los productos una vez para búsquedas O(1) al enriquecer líneas.
  const productMap = useMemo(
    () => new Map(products.map((product) => [product.id, product])),
    [products],
  );

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  const add = useCallback(
    (productId: string) => {
      cartStore.add(productId);
      setIsOpen(true);
    },
    [],
  );

  const value = useMemo<CartContextValue>(() => {
    // Se enriquecen las líneas con su producto; los ids desconocidos (p. ej.
    // tras un cambio de catálogo) se descartan de la vista derivada.
    const entries: CartEntry[] = lines.flatMap((line) => {
      const product = productMap.get(line.productId);
      if (!product) return [];
      return [
        {
          product,
          quantity: line.quantity,
          lineTotalCents: product.price.finalCents * line.quantity,
        },
      ];
    });

    return {
      entries,
      count: entries.reduce((sum, entry) => sum + entry.quantity, 0),
      subtotalCents: entries.reduce(
        (sum, entry) => sum + entry.lineTotalCents,
        0,
      ),
      isOpen,
      add,
      setQuantity: cartStore.setQuantity,
      remove: cartStore.remove,
      clear: cartStore.clear,
      open,
      close,
    };
  }, [lines, productMap, isOpen, add, open, close]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a <CartProvider>.");
  }
  return context;
}
