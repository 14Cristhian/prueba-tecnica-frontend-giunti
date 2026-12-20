"use client";

import { AnimatePresence, motion } from "motion/react";
import { ShoppingBag } from "lucide-react";

import { cn } from "@/lib/cn";
import { useCart } from "../cart-context";

interface CartButtonProps {
  className?: string;
}

/** Header trigger that opens the cart drawer and shows a live item count. */
export function CartButton({ className }: CartButtonProps) {
  const { count, open } = useCart();

  return (
    <>
      {/* Polite announcement so the live item count reaches screen readers
          even when the drawer is not opened (e.g. quantity changes). */}
      <span role="status" aria-live="polite" className="sr-only">
        {count > 0
          ? `${count} ${count === 1 ? "articolo" : "articoli"} nel carrello`
          : "Carrello vuoto"}
      </span>
      <button
        type="button"
        onClick={open}
        aria-label={`Apri il carrello${count > 0 ? `, ${count} articoli` : ""}`}
        className={cn(
          "relative grid size-11 place-items-center rounded-md text-ink transition-colors hover:bg-surface-muted hover:text-primary-700",
          className,
        )}
      >
        <ShoppingBag className="size-5.5" aria-hidden />
        <AnimatePresence>
          {count > 0 ? (
            <motion.span
              key={count}
              initial={{ scale: 0.4, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.4, opacity: 0 }}
              transition={{ type: "spring", stiffness: 500, damping: 22 }}
              className="absolute -top-0.5 -right-0.5 grid min-w-5 place-items-center rounded-full bg-accent-500 px-1 text-[0.65rem] font-bold text-white tabular-nums"
              aria-hidden
            >
              {count}
            </motion.span>
          ) : null}
        </AnimatePresence>
      </button>
    </>
  );
}
