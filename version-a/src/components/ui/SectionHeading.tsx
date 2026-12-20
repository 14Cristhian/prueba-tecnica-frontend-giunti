import { cn } from "@/lib/cn";

interface SectionHeadingProps {
  /** Small uppercase label above the title. */
  eyebrow?: string;
  /** Optional editorial index, e.g. "01" → renders "01 — Catalogo". */
  index?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  /** Heading level for correct document outline (default: h2). */
  as?: "h1" | "h2" | "h3";
}

/** Reusable section header: numbered eyebrow + title + supporting description. */
export function SectionHeading({
  eyebrow,
  index,
  title,
  description,
  align = "left",
  className,
  as: Heading = "h2",
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex max-w-2xl flex-col gap-4",
        align === "center" && "mx-auto items-center text-center",
        className,
      )}
    >
      {eyebrow ? (
        <span className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.1em] text-primary-600 uppercase">
          {index ? (
            <>
              <span className="text-ink-faint tabular-nums">{index}</span>
              <span className="h-px w-5 bg-line-strong" aria-hidden />
            </>
          ) : (
            <span className="h-px w-6 bg-primary-400" aria-hidden />
          )}
          {eyebrow}
        </span>
      ) : null}
      <Heading className="font-display text-[1.75rem] leading-[1.1] font-extrabold tracking-[-0.025em] text-balance text-ink sm:text-[2.125rem]">
        {title}
      </Heading>
      {description ? (
        <p className="max-w-xl text-[1.0625rem] leading-relaxed text-pretty text-ink-soft">
          {description}
        </p>
      ) : null}
    </div>
  );
}
