import { cn } from "@/lib/cn";
import { Container } from "./Container";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  /** Anchor id used by in-page navigation. */
  id?: string;
  /** Constrain children to the shared container width (default: true). */
  contained?: boolean;
}

/** A page section with consistent vertical rhythm and an optional container. */
export function Section({
  id,
  contained = true,
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn("scroll-mt-24 py-16 sm:py-20 lg:py-28", className)}
      {...props}
    >
      {contained ? <Container>{children}</Container> : children}
    </section>
  );
}
