import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Tone = "light" | "dark";

/**
 * Survey-marker eyebrow: "(01) ── Label".
 * The index gives every page an editorial, numbered rhythm.
 */
export function Eyebrow({
  children,
  index,
  tone = "light",
  className,
}: {
  children: ReactNode;
  index?: string;
  tone?: Tone;
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <p className={cn("label-caps flex items-center gap-3", dark ? "text-sage" : "text-earth-ink", className)}>
      {index ? <span className={dark ? "text-lime" : "text-leaf-ink"}>({index})</span> : null}
      <span aria-hidden="true" className={cn("h-px w-8", dark ? "bg-sage/50" : "bg-earth/50")} />
      <span>{children}</span>
    </p>
  );
}

/**
 * Accent styling for <em> inside headings: Playfair italic, used for one or
 * two words per heading to add landscape warmth to the technical sans.
 */
export const headingAccent =
  "[&_em]:font-serif [&_em]:font-normal [&_em]:italic [&_em]:tracking-[-0.01em]";

interface SectionHeadingProps {
  eyebrow?: ReactNode;
  index?: string;
  title: ReactNode;
  lead?: ReactNode;
  as?: "h1" | "h2" | "h3";
  size?: "xl" | "lg" | "md";
  align?: "left" | "center";
  tone?: Tone;
  className?: string;
  /** Optional element (e.g. a link) placed beside the heading on wide screens. */
  aside?: ReactNode;
}

const sizeClasses = {
  xl: "text-display-xl",
  lg: "text-display-lg",
  md: "text-display-md",
};

export function SectionHeading({
  eyebrow,
  index,
  title,
  lead,
  as: Tag = "h2",
  size = "lg",
  align = "left",
  tone = "light",
  className,
  aside,
}: SectionHeadingProps) {
  const dark = tone === "dark";
  const centered = align === "center";

  const content = (
    <div className={cn("max-w-3xl", centered && "mx-auto text-center")}>
      {eyebrow ? (
        <Eyebrow index={index} tone={tone} className={cn("mb-6", centered && "justify-center")}>
          {eyebrow}
        </Eyebrow>
      ) : null}
      <Tag className={cn(sizeClasses[size], headingAccent, dark ? "text-beige [&_em]:text-lime" : "text-ink [&_em]:text-forest")}>
        {title}
      </Tag>
      {lead ? (
        <p className={cn("mt-6 text-lead", dark ? "text-beige/75" : "text-ink/70", centered && "mx-auto max-w-2xl")}>
          {lead}
        </p>
      ) : null}
    </div>
  );

  if (!aside) return <div className={className}>{content}</div>;

  return (
    <div className={cn("flex flex-col gap-8 md:flex-row md:items-end md:justify-between", className)}>
      {content}
      <div className="shrink-0">{aside}</div>
    </div>
  );
}
