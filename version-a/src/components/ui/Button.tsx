import Link from "next/link";
import { cn } from "@/lib/cn";

type ButtonVariant = "primary" | "accent" | "outline" | "ghost" | "white";
type ButtonSize = "sm" | "md" | "lg";

const BASE =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-[transform,background-color,box-shadow,border-color,color] duration-200 ease-[var(--ease-out-soft)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500 disabled:pointer-events-none disabled:opacity-60";

const VARIANTS: Record<ButtonVariant, string> = {
  primary:
    "bg-primary-600 text-white shadow-sm hover:-translate-y-0.5 hover:bg-primary-700 hover:shadow-md active:translate-y-0 active:shadow-sm",
  accent:
    "bg-accent-500 text-white shadow-sm hover:-translate-y-0.5 hover:bg-accent-600 hover:shadow-md active:translate-y-0 active:shadow-sm",
  outline:
    "border border-primary-200 bg-transparent text-primary-700 hover:border-primary-300 hover:bg-primary-50 hover:text-primary-800 active:bg-primary-100",
  ghost: "text-primary-700 hover:bg-primary-50 hover:text-primary-800",
  white:
    "bg-white text-primary-700 shadow-sm hover:-translate-y-0.5 hover:bg-primary-50 hover:shadow-md active:translate-y-0 active:shadow-sm",
};

const SIZES: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-13 px-7 text-[0.9375rem]",
};

interface CommonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
}

type ButtonAsButton = CommonProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof CommonProps> & {
    href?: undefined;
  };

type ButtonAsLink = CommonProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof CommonProps> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

/**
 * Polymorphic action primitive. Renders an accessible `<button>` by default,
 * or a Next.js `<Link>` when an `href` is provided — same visual variants for
 * both, so CTAs and navigation stay perfectly consistent.
 */
export function Button({
  variant = "primary",
  size = "md",
  className,
  ...props
}: ButtonProps) {
  const classes = cn(BASE, VARIANTS[variant], SIZES[size], className);

  if ("href" in props && props.href !== undefined) {
    const { href, ...rest } = props;
    return <Link href={href} className={classes} {...rest} />;
  }

  const { type = "button", ...rest } = props as ButtonAsButton;
  return <button type={type} className={classes} {...rest} />;
}
