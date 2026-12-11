"use client";

import Image from "next/image";
import { useCallback, useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import { ArrowUpRight, Check, MessageCircle } from "lucide-react";
import { solutionGroups, solutionHref, solutions, solutionsByGroup } from "@/data/solutions";
import type { SolutionGroup, SolutionSummary } from "@/types";
import { cn, whatsappUrl } from "@/lib/utils";
import { clearHash, enquireAbout, scrollToSection, useHashTarget } from "@/lib/hash";
import { Modal } from "@/components/ui/modal";
import { Button, ButtonLink } from "@/components/ui/button";

/** Detail panel for one service, opened in place (one-page site). */
function ServiceDetail({ service, onClose }: { service: SolutionSummary; onClose: () => void }) {
  const group = solutionGroups.find((g) => g.id === service.group)!;
  return (
    <article>
      <div className="relative aspect-[16/9] overflow-hidden sm:aspect-[21/9]">
        <Image src={service.image.src} alt={service.image.alt} fill sizes="(min-width: 640px) 900px, 100vw" className="animate-hero-settle object-cover" />
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,transparent_40%,rgb(9_42_28/0.7)_100%)]" />
        <p className="label-caps absolute bottom-5 left-6 text-lime sm:left-10">{group.title}</p>
      </div>
      <div className="p-6 sm:p-10">
        <h2 className="text-display-lg">{service.title}</h2>
        <p className="mt-4 max-w-2xl text-lead text-ink/70">{service.summary}</p>
        <ul className="mt-8 grid gap-3 sm:grid-cols-3">
          {service.highlights.map((h) => (
            <li key={h} className="flex gap-3 rounded-card border border-line bg-white p-4 text-[0.9375rem] leading-snug">
              <Check className="mt-0.5 size-4 shrink-0 text-leaf-ink" aria-hidden="true" />
              {h}
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button
            variant="solid"
            size="lg"
            withIcon
            onClick={() => {
              onClose();
              enquireAbout(service.title);
            }}
          >
            Enquire about this
          </Button>
          <ButtonLink
            href={whatsappUrl(`Hello GREENSCAPE, I would like to know more about ${service.title}.`)}
            external
            variant="outline"
            size="lg"
            icon={<MessageCircle className="size-4" />}
          >
            Ask on WhatsApp
          </ButtonLink>
        </div>
      </div>
    </article>
  );
}

/**
 * Tabbed service index. On pointer devices a preview image follows the
 * cursor over the list; on touch devices each row shows a thumbnail.
 * Rows (and any `#service-<slug>` link on the page) open a detail panel.
 */
export function ServicesExplorer() {
  const [group, setGroup] = useState<SolutionGroup>("nursery");
  const [hovered, setHovered] = useState<number | null>(null);
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const items = solutionsByGroup(group);
  const openService = solutions.find((s) => s.slug === openSlug) ?? null;

  // #service-<slug> opens a panel; #services-<group> switches tab and scrolls here.
  useHashTarget(
    "service",
    useCallback((slug: string) => {
      const s = solutions.find((x) => x.slug === slug);
      if (s) {
        setGroup(s.group);
        setOpenSlug(s.slug);
      }
    }, []),
  );
  useHashTarget(
    "services",
    useCallback((g: string) => {
      if (solutionGroups.some((x) => x.id === g)) {
        setGroup(g as SolutionGroup);
        scrollToSection("services");
      }
    }, []),
  );

  const closePanel = useCallback(() => {
    setOpenSlug(null);
    clearHash();
  }, []);

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const list = listRef.current;
    const preview = previewRef.current;
    if (!list || !preview) return;
    const rect = list.getBoundingClientRect();
    preview.style.transform = `translate3d(${e.clientX - rect.left}px, ${e.clientY - rect.top}px, 0) translate(-50%, -50%)`;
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
      {/* Tabs: a single scrollable row on phones */}
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="no-scrollbar -mx-[var(--g)] overflow-x-auto px-[var(--g)] [--g:clamp(1.25rem,0.6rem+2.8vw,3rem)] md:mx-0 md:px-0">
          <div role="tablist" aria-label="Service disciplines" className="inline-flex gap-1 rounded-full border border-line-dark bg-moss/40 p-1">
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
                    "h-10 rounded-full px-5 font-display text-sm whitespace-nowrap transition-colors duration-500 ease-brand",
                    selected ? "bg-lime text-ink" : "text-beige/75 hover:text-beige",
                  )}
                >
                  {g.title}
                </button>
              );
            })}
          </div>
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
              <a
                href={solutionHref(s.slug)}
                onClick={(e) => {
                  e.preventDefault();
                  setOpenSlug(s.slug);
                }}
                onMouseEnter={() => setHovered(i)}
                onFocus={() => setHovered(i)}
                onBlur={() => setHovered(null)}
                className="group grid grid-cols-[auto_1fr_auto] items-center gap-4 py-6 md:grid-cols-[4rem_1.1fr_1fr_auto] md:gap-8 md:py-9"
              >
                <span className="label-caps hidden text-sage/80 md:inline">0{i + 1}</span>
                <span className="relative size-16 shrink-0 overflow-hidden rounded-card md:hidden">
                  <Image src={s.image.src} alt="" fill sizes="64px" className="object-cover" />
                </span>
                <span>
                  <span className="block font-display text-[clamp(1.25rem,1rem+1.4vw,2.25rem)] leading-tight tracking-[-0.025em] text-beige transition-[color,transform] duration-500 ease-brand group-hover:translate-x-2 group-hover:text-lime">
                    {s.title}
                  </span>
                  <span className="mt-1 line-clamp-2 block text-sm text-beige/60 md:hidden">{s.summary}</span>
                </span>
                <span className="hidden text-[0.9375rem] leading-relaxed text-beige/65 md:block">{s.summary}</span>
                <span
                  aria-hidden="true"
                  className="inline-flex size-11 items-center justify-center rounded-full border border-line-dark text-beige transition-all duration-500 ease-brand group-hover:rotate-45 group-hover:border-lime group-hover:bg-lime group-hover:text-ink"
                >
                  <ArrowUpRight className="size-5" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <Modal open={openService !== null} onClose={closePanel} label={openService?.title ?? "Service details"}>
        {openService ? <ServiceDetail service={openService} onClose={closePanel} /> : null}
      </Modal>
    </div>
  );
}
