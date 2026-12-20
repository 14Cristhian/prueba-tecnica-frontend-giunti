import Image from "next/image";
import Link from "next/link";

import { SITE } from "@/config/site";
import { cn } from "@/lib/cn";

interface LogoProps {
  className?: string;
  /** "light" inverts the mark to white for use on dark backgrounds. */
  variant?: "default" | "light";
  /** Prioritise loading (use for the above-the-fold header logo). */
  priority?: boolean;
}

/**
 * Official Giunti Psychometrics lockup. The source asset keeps its intrinsic
 * ratio (974×300); height is controlled via Tailwind so it scales crisply.
 */
export function Logo({
  className,
  variant = "default",
  priority = false,
}: LogoProps) {
  return (
    <Link
      href="#top"
      aria-label={`${SITE.name} — home`}
      className={cn(
        "inline-flex items-center rounded-md transition-opacity hover:opacity-90",
        className,
      )}
    >
      <Image
        src="/giunti-logo.png"
        alt={SITE.name}
        width={974}
        height={300}
        priority={priority}
        sizes="160px"
        className={cn(
          "h-8 w-auto",
          variant === "light" && "brightness-0 invert",
        )}
      />
    </Link>
  );
}
