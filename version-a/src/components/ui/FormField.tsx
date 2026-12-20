import { AlertCircle } from "lucide-react";
import { cn } from "@/lib/cn";

interface FormFieldProps {
  /** Id shared by the label's `htmlFor` and the control. */
  id: string;
  label: string;
  /** Validation message; when present the field is rendered in its error state. */
  error?: string;
  /** Optional helper text shown when there is no error. */
  hint?: string;
  required?: boolean;
  className?: string;
  /**
   * Render-prop that receives wiring for the control so it stays accessible:
   * the field id and the id of the message element for `aria-describedby`.
   */
  children: (field: {
    id: string;
    describedBy: string | undefined;
    invalid: boolean;
  }) => React.ReactNode;
}

/**
 * Accessible field wrapper: associates label, control and message, and exposes
 * the invalid state so any control (input, textarea, …) can plug in.
 */
export function FormField({
  id,
  label,
  error,
  hint,
  required,
  className,
  children,
}: FormFieldProps) {
  const messageId = `${id}-message`;
  const invalid = Boolean(error);
  const describedBy = error || hint ? messageId : undefined;

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={id} className="text-sm font-semibold text-ink">
        {label}
        {required ? (
          <span className="text-danger-500" aria-hidden>
            {" *"}
          </span>
        ) : null}
      </label>

      {children({ id, describedBy, invalid })}

      {error ? (
        <p
          id={messageId}
          role="alert"
          className="flex items-center gap-1.5 text-sm font-medium text-danger-600"
        >
          <AlertCircle className="size-4 shrink-0" aria-hidden />
          {error}
        </p>
      ) : hint ? (
        <p id={messageId} className="text-sm text-ink-faint">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
