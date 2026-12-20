import Image from "next/image";
import { CalendarDays, Star, UserRound, Users } from "lucide-react";

import { Badge } from "@/components/ui";
import { AddToCartButton } from "@/features/cart/components/AddToCartButton";
import { discountPercent, formatDate } from "@/lib/format";
import type { Product } from "@/types/catalog";
import { FormatBadge } from "./FormatBadge";
import { PriceTag } from "./PriceTag";

interface ProductCardProps {
  product: Product;
}

/**
 * Catalogue card. A whole-card overlay link keeps the target large and
 * accessible, while price and badges stay visually layered. Hierarchy: title
 * and price dominate, meta recedes.
 */
export function ProductCard({ product }: ProductCardProps) {
  const discount = discountPercent(product.price);
  const isTest = product.kind === "test";

  return (
    <article className="group relative isolate flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surface transition-[transform,border-color,box-shadow] duration-300 ease-[var(--ease-out-soft)] hover:-translate-y-1 hover:border-line-strong hover:shadow-md focus-within:-translate-y-1 focus-within:border-line-strong focus-within:shadow-md has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-accent-500 has-[a:focus-visible]:ring-offset-2">
      {/* Media */}
      <div className="relative aspect-[4/3] overflow-hidden bg-surface-muted">
        <Image
          src={product.image.src}
          alt={product.image.alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:scale-[1.04]"
        />
        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-3">
          <FormatBadge format={product.format} />
          {discount > 0 ? <Badge tone="solid">−{discount}%</Badge> : null}
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2.5">
          <p className="text-[0.6875rem] font-semibold tracking-[0.12em] text-ink-faint uppercase">
            {isTest ? "Test" : "Corso di formazione"}
          </p>
          {product.featured ? (
            <span className="inline-flex items-center gap-1 text-[0.6875rem] font-semibold tracking-[0.04em] text-accent-600 uppercase">
              <Star className="size-3 fill-accent-500 text-accent-500" aria-hidden />
              In evidenza
            </span>
          ) : null}
        </div>

        <h3 className="mt-2.5 font-display text-[1.0625rem] leading-[1.3] font-bold text-balance text-ink">
          <a
            href={`#${product.id}`}
            className="transition-colors before:absolute before:inset-0 before:content-[''] focus:outline-none group-hover:text-primary-700"
          >
            {product.name}
          </a>
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-soft">
          {product.summary}
        </p>

        {/* Meta */}
        <dl className="mt-4 flex flex-col gap-2 text-sm text-ink-soft">
          <div className="flex items-center gap-2">
            <UserRound className="size-4 shrink-0 text-ink-faint" aria-hidden />
            <dt className="sr-only">{isTest ? "Autore" : "Docente"}</dt>
            <dd>{product.author}</dd>
          </div>
          <div className="flex items-center gap-2">
            {isTest ? (
              <Users className="size-4 shrink-0 text-ink-faint" aria-hidden />
            ) : (
              <CalendarDays
                className="size-4 shrink-0 text-ink-faint"
                aria-hidden
              />
            )}
            <dt className="sr-only">
              {isTest ? "Fascia d'età" : "Data di inizio"}
            </dt>
            <dd>
              {isTest
                ? product.ageRange
                : product.startDate
                  ? `Inizio ${formatDate(product.startDate)}`
                  : null}
            </dd>
          </div>
        </dl>

        {/* Footer: price + add to cart */}
        <div className="mt-auto flex items-end justify-between gap-3 border-t border-line pt-4">
          <PriceTag price={product.price} />
          <AddToCartButton
            productId={product.id}
            productName={product.name}
          />
        </div>
      </div>
    </article>
  );
}
