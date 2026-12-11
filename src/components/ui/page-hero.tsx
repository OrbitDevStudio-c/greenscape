import Image from "next/image";
import type { ReactNode } from "react";
import type { ImageAsset, NavItem } from "@/types";
import { cn } from "@/lib/utils";
import { Breadcrumbs } from "./breadcrumbs";
import { Eyebrow, headingAccent } from "./section-heading";
import { ContourPattern } from "./contour-pattern";

interface PageHeroProps {
  title: ReactNode;
  eyebrow?: ReactNode;
  lead?: ReactNode;
  image: ImageAsset;
  /** Breadcrumb trail (without Home). Omit to hide breadcrumbs. */
  breadcrumbs?: NavItem[];
  /** CTAs or meta shown under the lead. */
  children?: ReactNode;
  /** Shorter variant for detail pages. */
  size?: "default" | "compact";
}

/**
 * Inner-page hero: full-bleed cinematic photograph, bottom-weighted
 * typography and breadcrumbs. Always dark, so the transparent header
 * reads correctly over it.
 */
export function PageHero({ title, eyebrow, lead, image, breadcrumbs, children, size = "default" }: PageHeroProps) {
  return (
    <section
      data-tone="dark"
      className={cn(
        "relative isolate flex overflow-hidden bg-ink text-beige",
        size === "default" ? "min-h-[78svh]" : "min-h-[62svh]",
      )}
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        preload
        fetchPriority="high"
        sizes="100vw"
        quality={75}
        className="animate-hero-settle -z-20 object-cover"
      />
      {/* Legibility scrim: darker at the base where the type sits */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(9_42_28/0.55)_0%,rgb(9_42_28/0.25)_35%,rgb(9_42_28/0.85)_100%)]"
      />
      {/* Side scrim keeps the left-aligned type legible over bright photography */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(9_42_28/0.7)_0%,rgb(9_42_28/0.35)_45%,transparent_75%)]"
      />
      <ContourPattern className="text-beige opacity-[0.05]" />

      <div className="container-site flex flex-col justify-end pt-[calc(var(--spacing-header)+5rem)] pb-14 md:pb-20">
        {breadcrumbs ? <Breadcrumbs items={breadcrumbs} tone="dark" className="animate-rise-in mb-10" /> : null}
        <div className="animate-rise-in max-w-4xl [animation-delay:120ms]">
          {eyebrow ? (
            <Eyebrow tone="dark" className="mb-6">
              {eyebrow}
            </Eyebrow>
          ) : null}
          <h1 className={cn("text-display-xl text-beige [&_em]:text-lime", headingAccent)}>{title}</h1>
          {lead ? <p className="mt-6 max-w-2xl text-lead text-beige/80">{lead}</p> : null}
          {children ? <div className="mt-10 flex flex-wrap items-center gap-4">{children}</div> : null}
        </div>
      </div>
    </section>
  );
}
