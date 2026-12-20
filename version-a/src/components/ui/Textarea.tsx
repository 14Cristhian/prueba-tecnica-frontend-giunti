import { cn } from "@/lib/cn";
import { controlClasses } from "./Input";

type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement>;

/** Styled multi-line text control. Forwards ref for react-hook-form. */
export function Textarea({ className, ...props }: TextareaProps) {
  return (
    <textarea
      className={cn(controlClasses, "min-h-32 resize-y", className)}
      {...props}
    />
  );
}
