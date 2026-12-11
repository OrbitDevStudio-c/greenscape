import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type SectionTone = "beige" | "paper" | "white" | "ink" | "forest";

const toneClasses: Record<SectionTone, string> = {
  beige: "bg-beige text-ink",
  paper: "bg-paper text-ink",
  white: "bg-white text-ink",
  ink: "bg-ink text-beige",
  forest: "bg-forest text-beige",
};

export const isDarkTone = (tone: SectionTone) => tone === "ink" || tone === "forest";

type SectionProps = ComponentPropsWithoutRef<"section"> & {
  tone?: SectionTone;
  /** Vertical rhythm: default, compact, or none (for full-bleed layouts). */
  spacing?: "default" | "compact" | "none";
  /** Wrap children in the site container (default true). */
  contained?: boolean;
};

/** Page section with a brand tone and consistent vertical rhythm. */
export function Section({
  tone = "beige",
  spacing = "default",
  contained = true,
  className,
  children,
  ...rest
}: SectionProps) {
  return (
    <section
      data-tone={isDarkTone(tone) ? "dark" : "light"}
      className={cn(
        "relative isolate",
        toneClasses[tone],
        spacing === "default" && "section-y",
        spacing === "compact" && "section-y-sm",
        className,
      )}
      {...rest}
    >
      {contained ? <div className="container-site">{children}</div> : children}
    </section>
  );
}

/** Site-width container for content outside a Section. */
export function Container<T extends ElementType = "div">({
  as,
  className,
  children,
}: {
  as?: T;
  className?: string;
  children: ReactNode;
}) {
  const Tag = (as ?? "div") as ElementType;
  return <Tag className={cn("container-site", className)}>{children}</Tag>;
}
