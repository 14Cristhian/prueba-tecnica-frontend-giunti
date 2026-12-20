import { Badge } from "@/components/ui";
import { FORMAT_META } from "@/data/formats";
import { cn } from "@/lib/cn";
import type { ProductFormat } from "@/types/catalog";

interface FormatBadgeProps {
  format: ProductFormat;
}

/** Monochrome format chip with a single coloured indicator dot. */
export function FormatBadge({ format }: FormatBadgeProps) {
  const { label, dot } = FORMAT_META[format];

  return (
    <Badge tone="neutral">
      <span className={cn("size-1.5 rounded-full", dot)} aria-hidden />
      {label}
    </Badge>
  );
}
