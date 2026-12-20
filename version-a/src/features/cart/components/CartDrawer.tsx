"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";

import { Button } from "@/components/ui";
import { formatCurrency } from "@/lib/format";
import { useCart } from "../cart-context";
import type { CartEntry } from "../lib/cart";

const EASE = [0.22, 1, 0.36, 1] as const;

export function CartDrawer() {
  const { isOpen, close, entries, count, subtotalCents } = useCart();
  const overlayRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);

  // Focus management, Esc-to-close, focus trap, background scroll lock and
  // `inert` on the rest of the page so it is unreachable by pointer, keyboard
  // and assistive tech while the modal dialog is open.
  useEffect(() => {
    if (!isOpen) return;

    previouslyFocused.current = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";

    // Make every sibling of the drawer overlay inert (the header, main and
    // footer all live at this level), reinforcing the modal boundary.
    const overlay = overlayRef.current;
    const inerted: Element[] = [];
    if (overlay?.parentElement) {
      for (const sibling of Array.from(overlay.parentElement.children)) {
        if (sibling !== overlay && !sibling.hasAttribute("inert")) {
          sibling.setAttribute("inert", "");
          inerted.push(sibling);
        }
      }
    }

    const panel = panelRef.current;
    panel?.querySelector<HTMLElement>("[data-autofocus]")?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        return;
      }
      if (event.key !== "Tab" || !panel) return;

      const focusable = panel.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
      inerted.forEach((el) => el.removeAttribute("inert"));
      previouslyFocused.current?.focus();
    };
  }, [isOpen, close]);

  return (
    <AnimatePresence>
      {isOpen ? (
        <div ref={overlayRef} className="fixed inset-0 z-[70]">
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-primary-950/40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={close}
          />

          {/* Panel */}
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-title"
            className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-canvas shadow-lg"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            {/* Header */}
            <header className="flex items-center justify-between border-b border-line px-5 py-4">
              <h2
                id="cart-title"
                className="flex items-center gap-2 font-display text-lg font-bold text-ink"
              >
                <ShoppingBag className="size-5 text-primary-600" aria-hidden />
                Il tuo carrello
                {count > 0 ? (
                  <span className="text-sm font-medium text-ink-faint">
                    ({count})
                  </span>
                ) : null}
              </h2>
              <button
                type="button"
                data-autofocus
                onClick={close}
                aria-label="Chiudi il carrello"
                className="grid size-9 place-items-center rounded-md text-ink-soft transition-colors hover:bg-surface-muted hover:text-ink"
              >
                <X className="size-5" aria-hidden />
              </button>
            </header>

            {entries.length > 0 ? (
              <>
                <ul className="flex-1 divide-y divide-line overflow-y-auto px-5">
                  {entries.map((entry) => (
                    <CartRow key={entry.product.id} entry={entry} />
                  ))}
                </ul>
                <CartFooter subtotalCents={subtotalCents} />
              </>
            ) : (
              <EmptyCart onClose={close} />
            )}
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}

function CartRow({ entry }: { entry: CartEntry }) {
  const { setQuantity, remove } = useCart();
  const { product, quantity, lineTotalCents } = entry;

  return (
    <li className="flex gap-4 py-4">
      <div className="relative size-20 shrink-0 overflow-hidden rounded-lg bg-surface-muted">
        <Image
          src={product.image.src}
          alt={product.image.alt}
          fill
          sizes="80px"
          className="object-cover"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-sm leading-snug font-semibold text-ink">
            {product.name}
          </h3>
          <button
            type="button"
            onClick={() => remove(product.id)}
            aria-label={`Rimuovi ${product.name} dal carrello`}
            className="grid size-7 shrink-0 place-items-center rounded-md text-ink-faint transition-colors hover:bg-danger-50 hover:text-danger-600"
          >
            <Trash2 className="size-4" aria-hidden />
          </button>
        </div>

        <div className="mt-auto flex items-center justify-between gap-2">
          {/* Quantity stepper */}
          <div className="inline-flex items-center rounded-full border border-line">
            <button
              type="button"
              onClick={() => setQuantity(product.id, quantity - 1)}
              aria-label="Diminuisci quantità"
              className="grid size-8 place-items-center rounded-l-full text-ink-soft transition-colors hover:bg-surface-muted"
            >
              <Minus className="size-3.5" aria-hidden />
            </button>
            <span className="min-w-8 text-center text-sm font-semibold text-ink tabular-nums">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity(product.id, quantity + 1)}
              aria-label="Aumenta quantità"
              className="grid size-8 place-items-center rounded-r-full text-ink-soft transition-colors hover:bg-surface-muted"
            >
              <Plus className="size-3.5" aria-hidden />
            </button>
          </div>
          <span className="text-sm font-bold text-ink tabular-nums">
            {formatCurrency(lineTotalCents)}
          </span>
        </div>
      </div>
    </li>
  );
}

function CartFooter({ subtotalCents }: { subtotalCents: number }) {
  const { clear } = useCart();

  return (
    <footer className="border-t border-line bg-surface px-5 py-5">
      <div className="mb-4 flex items-center justify-between">
        <span className="text-sm text-ink-soft">Subtotale</span>
        <span className="font-display text-xl font-bold text-ink tabular-nums">
          {formatCurrency(subtotalCents)}
        </span>
      </div>
      <p className="mb-4 text-xs text-ink-faint">
        Spese di spedizione e IVA calcolate al checkout.
      </p>
      <Button variant="primary" size="lg" className="w-full">
        Vai al checkout
      </Button>
      <button
        type="button"
        onClick={clear}
        className="mt-3 w-full text-center text-sm font-medium text-ink-faint transition-colors hover:text-danger-600"
      >
        Svuota carrello
      </button>
    </footer>
  );
}

function EmptyCart({ onClose }: { onClose: () => void }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
      <span className="grid size-16 place-items-center rounded-full bg-surface-muted text-primary-500">
        <ShoppingBag className="size-7" aria-hidden />
      </span>
      <div className="flex flex-col gap-1">
        <h3 className="font-display text-lg font-bold text-ink">
          Il carrello è vuoto
        </h3>
        <p className="max-w-xs text-sm text-ink-soft">
          Aggiungi test o corsi dal catalogo per iniziare.
        </p>
      </div>
      <Button variant="outline" onClick={onClose}>
        Esplora il catalogo
      </Button>
    </div>
  );
}
