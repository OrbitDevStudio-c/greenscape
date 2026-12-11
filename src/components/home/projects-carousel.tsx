"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import { ArrowLeft, ArrowRight, MapPin } from "lucide-react";
import { projectCategoryLabels, projectHref } from "@/data/projects";
import type { ProjectSummary } from "@/types";
import { DemoLabel, Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

/**
 * Horizontal project gallery: native scroll-snap (touch/trackpad), arrow
 * buttons, mouse drag on desktop and a live progress bar.
 */
export function ProjectsCarousel({ projects }: { projects: ProjectSummary[] }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [progress, setProgress] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const drag = useRef({ active: false, startX: 0, scrollLeft: 0, moved: false });

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? el.scrollLeft / max : 0);
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft >= max - 4);
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const scrollByCard = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector("li");
    const step = card ? card.getBoundingClientRect().width + 20 : el.clientWidth * 0.8;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * step, behavior: reduce ? "auto" : "smooth" });
  };

  // Mouse drag (touch uses native scrolling)
  const onPointerDown = (e: PointerEvent<HTMLUListElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = trackRef.current!;
    drag.current = { active: true, startX: e.clientX, scrollLeft: el.scrollLeft, moved: false };
  };
  const onPointerMove = (e: PointerEvent<HTMLUListElement>) => {
    const d = drag.current;
    if (!d.active) return;
    const dx = e.clientX - d.startX;
    if (Math.abs(dx) > 5 && !d.moved) {
      d.moved = true;
      trackRef.current!.style.scrollSnapType = "none";
      trackRef.current!.setPointerCapture(e.pointerId);
    }
    if (d.moved) trackRef.current!.scrollLeft = d.scrollLeft - dx;
  };
  const endDrag = () => {
    const el = trackRef.current;
    if (el) el.style.scrollSnapType = "";
    drag.current.active = false;
  };

  return (
    <div>
      <ul
        ref={trackRef}
        onScroll={update}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={(e) => {
          // Swallow the click that ends a drag so cards are not opened accidentally.
          if (drag.current.moved) {
            e.preventDefault();
            e.stopPropagation();
            drag.current.moved = false;
          }
        }}
        className="no-scrollbar -mx-[var(--gutter)] flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-[var(--gutter)] px-[var(--gutter)] pb-2 [--gutter:clamp(1.25rem,0.6rem+2.8vw,3rem)] md:cursor-grab md:active:cursor-grabbing"
        aria-label="Featured concept projects"
      >
        {projects.map((p) => (
          <li
            key={p.slug}
            className={cn(
              "shrink-0 snap-start",
              "w-[84%] sm:w-[60%] md:w-[46%] lg:w-[36%]",
            )}
          >
            <a href={projectHref(p.slug)} draggable={false} className="group flex h-full flex-col">
              <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-forest">
                <Image
                  src={p.cover.src}
                  alt={p.cover.alt}
                  fill
                  draggable={false}
                  sizes="(min-width: 1024px) 36vw, (min-width: 640px) 60vw, 84vw"
                  className="img-zoom object-cover"
                />
                <div className="absolute inset-x-4 top-4 flex flex-wrap gap-2">
                  <Badge tone="overlay">{projectCategoryLabels[p.category]}</Badge>
                  {p.isSample ? <DemoLabel kind="concept" tone="overlay" /> : null}
                </div>
              </div>
              <div className="mt-5 flex flex-1 flex-col">
                <p className="flex items-center gap-1.5 text-xs text-ink/65">
                  <MapPin className="size-3.5" aria-hidden="true" />
                  {p.location}
                </p>
                <h3 className="mt-2 font-display text-2xl tracking-[-0.02em] transition-colors duration-300 group-hover:text-leaf-ink">
                  {p.title}
                </h3>
                <p className="mt-2 line-clamp-3 text-[0.9375rem] text-ink/65">{p.summary}</p>
                <span className="label-caps mt-4 inline-flex items-center gap-2 text-leaf-ink">
                  View concept
                  <ArrowRight aria-hidden="true" className="size-3.5 transition-transform duration-500 ease-brand group-hover:translate-x-1" />
                </span>
              </div>
            </a>
          </li>
        ))}
      </ul>

      {/* Controls */}
      <div className="mt-10 flex items-center gap-6">
        <div className="relative h-px flex-1 bg-line-strong" aria-hidden="true">
          <div
            className="absolute inset-y-[-1px] left-0 bg-ink transition-[width] duration-300"
            style={{ width: `${Math.max(progress * 100, 8)}%` }}
          />
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            disabled={atStart}
            aria-label="Previous project"
            className="inline-flex size-12 items-center justify-center rounded-full border border-line-strong transition-colors hover:bg-ink hover:text-beige disabled:pointer-events-none disabled:opacity-35"
          >
            <ArrowLeft className="size-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            disabled={atEnd}
            aria-label="Next project"
            className="inline-flex size-12 items-center justify-center rounded-full border border-line-strong transition-colors hover:bg-ink hover:text-beige disabled:pointer-events-none disabled:opacity-35"
          >
            <ArrowRight className="size-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
