import { useId } from "react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/**
 * GREENSCAPE mark: a leaf whose interior is cut by terrace / crop-row
 * contour lines, joining landscape form and agricultural precision.
 * The lines are a true mask, so the mark works on any background.
 */
export function LogoMark({ className, dotClassName }: { className?: string; dotClassName?: string }) {
  const maskId = `gs-leaf-${useId().replace(/:/g, "")}`;
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className={cn("shrink-0", className)}>
      <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="40" height="40">
        <path d="M20 3.5C29.5 9 34 17 34 24.5 34 32 27.8 37 20 37S6 32 6 24.5C6 17 10.5 9 20 3.5Z" fill="#fff" />
        <g stroke="#000" strokeWidth="1.7" strokeLinecap="round" fill="none">
          <path d="M20 12.5V36" />
          <path d="M13.5 16.4c2.2 1.1 4.3 1.6 6.5 1.6s4.3-.5 6.5-1.6" />
          <path d="M10.6 22c3.1 1.6 6.2 2.4 9.4 2.4s6.3-.8 9.4-2.4" />
          <path d="M8.6 28c3.7 1.9 7.5 2.9 11.4 2.9s7.7-1 11.4-2.9" />
        </g>
        <circle cx="20" cy="9.4" r="3.6" fill="#000" />
      </mask>
      <rect width="40" height="40" fill="currentColor" mask={`url(#${maskId})`} />
      <circle cx="20" cy="9.4" r="2.3" className={cn("fill-lime", dotClassName)} />
    </svg>
  );
}

interface LogoProps {
  className?: string;
  /** light = for dark backgrounds; dark = for light backgrounds. */
  tone?: "light" | "dark";
  showTagline?: boolean;
}

export function Logo({ className, tone = "dark", showTagline = false }: LogoProps) {
  const isLight = tone === "light";
  return (
    <span className={cn("inline-flex items-center gap-2.5", isLight ? "text-beige" : "text-ink", className)}>
      <LogoMark
        className={cn("size-9", isLight ? "text-beige" : "text-forest")}
        dotClassName={isLight ? "fill-lime" : "fill-leaf"}
      />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.0625rem] font-semibold tracking-[0.22em]">{siteConfig.name}</span>
        {showTagline ? (
          <span className={cn("mt-1.5 font-serif text-[0.875rem] italic", isLight ? "text-sage" : "text-earth-ink")}>
            {siteConfig.tagline}
          </span>
        ) : null}
      </span>
    </span>
  );
}
