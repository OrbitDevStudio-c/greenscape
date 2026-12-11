import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type BadgeTone = "light" | "dark" | "overlay" | "lime";

const tones: Record<BadgeTone, string> = {
  light: "border-line-strong text-ink/75",
  dark: "border-line-dark text-beige/80",
  overlay: "border-white/25 bg-ink/40 text-beige backdrop-blur-md",
  lime: "border-transparent bg-lime text-ink",
};

/** Small uppercase chip for categories and content labels. */
export function Badge({ children, tone = "light", className }: { children: ReactNode; tone?: BadgeTone; className?: string }) {
  return (
    <span
      className={cn(
        "label-caps inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[0.6875rem] tracking-[0.14em]",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

/**
 * Honesty label for demonstration content. Used on every sample project,
 * testimonial and illustrative statistic.
 */
export function DemoLabel({
  kind = "concept",
  tone = "light",
  className,
}: {
  kind?: "concept" | "sample" | "illustrative";
  tone?: BadgeTone;
  className?: string;
}) {
  const text = { concept: "Concept project", sample: "Sample testimonial", illustrative: "Illustrative figures" }[kind];
  return (
    <Badge tone={tone} className={className}>
      <span aria-hidden="true" className="size-1.5 rounded-full bg-current opacity-70" />
      {text}
    </Badge>
  );
}
