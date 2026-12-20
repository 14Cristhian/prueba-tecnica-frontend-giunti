import { cn } from "@/lib/cn";
import { formatCurrency, hasDiscount } from "@/lib/format";
import type { Price } from "@/types/catalog";

interface PriceTagProps {
  price: Price;
  className?: string;
}

/**
 * Price block with a clear hierarchy: the final price is dominant, the
 * original is struck through and de-emphasised when an offer is active.
 */
export function PriceTag({ price, className }: PriceTagProps) {
  const discounted = hasDiscount(price);

  return (
    <div className={cn("flex flex-col gap-0.5", className)}>
      {discounted ? (
        <span className="text-xs text-ink-faint line-through tabular-nums">
          <span className="sr-only">Prezzo originale: </span>
          {formatCurrency(price.originalCents)}
        </span>
      ) : null}
      <span className="font-display text-[1.375rem] leading-none font-bold tracking-[-0.01em] text-ink tabular-nums">
        {discounted ? <span className="sr-only">Prezzo scontato: </span> : null}
        {formatCurrency(price.finalCents)}
      </span>
    </div>
  );
}
