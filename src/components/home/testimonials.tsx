"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import type { Testimonial } from "@/types";
import { DemoLabel } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

/**
 * Sample testimonial slider. Advances automatically every 8 s, pauses on
 * hover/focus and for reduced-motion users, and is fully keyboard operable.
 */
export function TestimonialSlider({ items }: { items: Testimonial[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % items.length), 8000);
    return () => window.clearInterval(id);
  }, [paused, items.length]);

  const go = (dir: 1 | -1) => setIndex((i) => (i + dir + items.length) % items.length);
  const t = items[index];

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      className="grid gap-12 lg:grid-cols-12"
    >
      <div className="lg:col-span-2">
        <Quote className="size-14 text-lime" strokeWidth={1.25} aria-hidden="true" />
      </div>

      <figure className="lg:col-span-10" aria-roledescription="carousel" aria-label="Sample testimonials">
        {/* Announce changes only when the user is in control (WAI-ARIA carousel pattern) */}
        <div aria-live={paused ? "polite" : "off"} className="min-h-[13rem] md:min-h-[11rem]">
          <blockquote key={index} className="animate-rise-in">
            <p className="font-display text-[clamp(1.5rem,1.1rem+1.5vw,2.5rem)] leading-[1.25] tracking-[-0.02em] text-beige">
              &ldquo;{t.quote}&rdquo;
            </p>
          </blockquote>
        </div>

        <figcaption className="mt-10 flex flex-col gap-6 border-t border-line-dark pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div key={`c-${index}`} className="animate-rise-in flex flex-wrap items-center gap-4">
            <div>
              <p className="font-display text-lg">{t.name}</p>
              <p className="text-sm text-sage">{t.role}</p>
            </div>
            {t.isSample ? <DemoLabel kind="sample" tone="dark" /> : null}
          </div>

          <div className="flex items-center gap-5">
            <div className="flex gap-2" role="group" aria-label="Choose testimonial">
              {items.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Show testimonial ${i + 1} of ${items.length}`}
                  aria-current={i === index}
                  className="flex h-6 items-center"
                >
                  <span
                    className={cn(
                      "block h-1 rounded-full transition-all duration-500 ease-brand",
                      i === index ? "w-10 bg-lime" : "w-4 bg-beige/25 hover:bg-beige/50",
                    )}
                  />
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous testimonial"
                className="inline-flex size-11 items-center justify-center rounded-full border border-line-dark transition-colors hover:bg-beige hover:text-ink"
              >
                <ArrowLeft className="size-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next testimonial"
                className="inline-flex size-11 items-center justify-center rounded-full border border-line-dark transition-colors hover:bg-beige hover:text-ink"
              >
                <ArrowRight className="size-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </figcaption>
      </figure>
    </div>
  );
}
