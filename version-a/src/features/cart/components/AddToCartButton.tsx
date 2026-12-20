"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, ShoppingBag } from "lucide-react";

import { cn } from "@/lib/cn";
import { useCart } from "../cart-context";

interface AddToCartButtonProps {
  productId: string;
  productName: string;
  className?: string;
}

/**
 * Compact "add to cart" control with momentary confirmation feedback. Sits
 * above the card's overlay link (`z-10`) so it stays independently clickable.
 */
export function AddToCartButton({
  productId,
  productName,
  className,
}: AddToCartButtonProps) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timeout.current) clearTimeout(timeout.current);
  }, []);

  const handleClick = () => {
    add(productId);
    setAdded(true);
    if (timeout.current) clearTimeout(timeout.current);
    timeout.current = setTimeout(() => setAdded(false), 1400);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={`Aggiungi ${productName} al carrello`}
      className={cn(
        "relative z-10 inline-flex h-10 items-center justify-center gap-2 rounded-full bg-primary-600 px-4 text-sm font-semibold text-white shadow-sm transition-all duration-200 ease-[var(--ease-out-soft)] hover:bg-primary-700 hover:shadow-md active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500",
        className,
      )}
    >
      <AnimatePresence mode="wait" initial={false}>
        {added ? (
          <motion.span
            key="added"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.18 }}
            className="inline-flex items-center gap-2"
          >
            <Check className="size-4" aria-hidden />
            Aggiunto
          </motion.span>
        ) : (
          <motion.span
            key="add"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.18 }}
            className="inline-flex items-center gap-2"
          >
            <ShoppingBag className="size-4" aria-hidden />
            Aggiungi
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
