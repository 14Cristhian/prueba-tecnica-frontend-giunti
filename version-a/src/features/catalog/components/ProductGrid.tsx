import { Reveal } from "@/components/ui/Reveal";
import type { Product } from "@/types/catalog";
import { ProductCard } from "./ProductCard";

interface ProductGridProps {
  products: readonly Product[];
}

/**
 * Responsive catalogue grid — 1 column on mobile, 2 on tablet, 3 on desktop,
 * as required by the brief. Cards animate in with a subtle staggered reveal.
 */
export function ProductGrid({ products }: ProductGridProps) {
  return (
    <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product, index) => (
        <Reveal
          as="li"
          key={product.id}
          delay={Math.min(index, 5) * 0.06}
          className="h-full"
        >
          <ProductCard product={product} />
        </Reveal>
      ))}
    </ul>
  );
}
