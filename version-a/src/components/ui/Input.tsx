import { cn } from "@/lib/cn";

/** Shared styling for text-like form controls (input + textarea). */
export const controlClasses = cn(
  "w-full rounded-lg border border-line bg-white px-4 py-3 text-ink",
  "placeholder:text-ink-faint transition-[border-color,box-shadow] duration-200 ease-[var(--ease-out-soft)]",
  "hover:border-line-strong",
  "focus:border-accent-500 focus:outline-none focus:ring-4 focus:ring-accent-500/15",
  "aria-[invalid=true]:border-danger-500 aria-[invalid=true]:ring-danger-500/15",
);

type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

/** Styled single-line text control. Forwards ref for react-hook-form. */
export function Input({ className, ...props }: InputProps) {
  return <input className={cn(controlClasses, className)} {...props} />;
}
