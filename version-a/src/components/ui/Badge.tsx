import { cn } from "@/lib/cn";

export type BadgeTone = "neutral" | "solid" | "success";

const TONES: Record<BadgeTone, string> = {
  // Monochrome chip on white — the system default.
  neutral: "bg-white/90 text-ink-soft ring-1 ring-line backdrop-blur-sm",
  // Filled brand chip — used sparingly for emphasis (e.g. discounts).
  solid: "bg-primary-700 text-white ring-1 ring-primary-700",
  success: "bg-success-50 text-success-700 ring-1 ring-success-500/20",
};

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
}

/** Compact, rounded label chip. Kept monochrome by default. */
export function Badge({
  tone = "neutral",
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-inset",
        TONES[tone],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}
