"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { solutionGroups, solutionHref, solutionsByGroup } from "@/data/solutions";
import type { SolutionGroup } from "@/types";
import { cn } from "@/lib/utils";

/**
 * Tabbed service index. On pointer devices a preview image follows the
 * cursor over the list; on touch devices each row shows a thumbnail.
 * Tabs follow the WAI-ARIA pattern (arrow keys, Home/End).
 */
export function ServicesExplorer() {
  const [group, setGroup] = useState<SolutionGroup>("landscape");
  const [hovered, setHovered] = useState<number | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const items = solutionsByGroup(group);

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const list = listRef.current;
    const preview = previewRef.current;
    if (!list || !preview) return;
    const rect = list.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    preview.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
  };

  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = solutionGroups.length - 1;
    let next = index;
    if (e.key === "ArrowRight") next = index === last ? 0 : index + 1;
    else if (e.key === "ArrowLeft") next = index === 0 ? last : index - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    else return;
    e.preventDefault();
    setGroup(solutionGroups[next].id);
    tabRefs.current[next]?.focus();
  };

  const activeGroup = solutionGroups.find((g) => g.id === group)!;

  return (
    <div>
      {/* Tabs */}
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div role="tablist" aria-label="Service disciplines" className="inline-flex w-fit flex-wrap gap-1 rounded-full border border-line-dark bg-moss/40 p-1">
          {solutionGroups.map((g, i) => {
            const selected = g.id === group;
            return (
              <button
                key={g.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                role="tab"
                id={`tab-${g.id}`}
                aria-selected={selected}
                aria-controls={`panel-${g.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setGroup(g.id)}
                onKeyDown={(e) => onTabKey(e, i)}
                className={cn(
                  "relative h-10 rounded-full px-5 font-display text-sm transition-colors duration-500 ease-brand",
                  selected ? "bg-lime text-ink" : "text-beige/75 hover:text-beige",
                )}
              >
                {g.title}
              </button>
            );
          })}
        </div>
        <p key={group} className="animate-rise-in max-w-sm text-sm text-sage md:text-right">
          {activeGroup.tagline}
        </p>
      </div>

      {/* Panel */}
      <div
        ref={listRef}
        role="tabpanel"
        id={`panel-${group}`}
        aria-labelledby={`tab-${group}`}
        onMouseMove={onMove}
        onMouseLeave={() => setHovered(null)}
        className="relative mt-12 border-t border-line-dark"
      >
        {/* Cursor-following preview (pointer devices only) */}
        <div
          ref={previewRef}
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute top-0 left-0 z-10 hidden aspect-[4/5] w-64 overflow-hidden rounded-card shadow-lift transition-[opacity,scale] duration-500 ease-brand [@media(pointer:fine)]:block",
            hovered === null ? "scale-90 opacity-0" : "scale-100 opacity-100",
          )}
        >
          {items.map((s, i) => (
            <Image
              key={s.slug}
              src={s.image.src}
              alt=""
              fill
              sizes="256px"
              className={cn(
                "object-cover transition-[opacity,scale] duration-700 ease-brand",
                hovered === i ? "scale-100 opacity-100" : "scale-110 opacity-0",
              )}
            />
          ))}
        </div>

        <ul>
          {items.map((s, i) => (
            <li key={s.slug} className="animate-rise-in border-b border-line-dark" style={{ animationDelay: `${i * 70}ms` }}>
              <Link
                href={solutionHref(s.slug)}
                onMouseEnter={() => setHovered(i)}
                onFocus={() => setHovered(i)}
                onBlur={() => setHovered(null)}
                className="group grid grid-cols-[auto_1fr_auto] items-center gap-5 py-7 md:grid-cols-[4rem_1.1fr_1fr_auto] md:gap-8 md:py-9"
              >
                <span className="label-caps text-sage/80">0{i + 1}</span>
                <span className="flex items-center gap-4">
                  <span className="relative size-14 shrink-0 overflow-hidden rounded-chip [@media(pointer:fine)]:hidden">
                    <Image src={s.image.src} alt="" fill sizes="56px" className="object-cover" />
                  </span>
                  <span className="font-display text-[clamp(1.375rem,1rem+1.4vw,2.25rem)] leading-tight tracking-[-0.025em] text-beige transition-[color,transform] duration-500 ease-brand group-hover:translate-x-2 group-hover:text-lime">
                    {s.title}
                  </span>
                </span>
                <span className="hidden text-[0.9375rem] leading-relaxed text-beige/65 md:block">{s.summary}</span>
                <span
                  aria-hidden="true"
                  className="inline-flex size-11 items-center justify-center rounded-full border border-line-dark text-beige transition-all duration-500 ease-brand group-hover:rotate-45 group-hover:border-lime group-hover:bg-lime group-hover:text-ink"
                >
                  <ArrowUpRight className="size-5" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
