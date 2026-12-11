"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Expand } from "lucide-react";
import { gallery } from "@/data/home";
import { cn } from "@/lib/utils";
import { Modal } from "@/components/ui/modal";
import { Reveal } from "@/components/ui/reveal";

/** Mosaic grid with a full-screen viewer (arrow keys and swipe to browse). */
export function GalleryGrid() {
  const [index, setIndex] = useState<number | null>(null);
  const count = gallery.length;
  const close = useCallback(() => setIndex(null), []);
  const step = useCallback((dir: 1 | -1) => setIndex((i) => (i === null ? i : (i + dir + count) % count)), [count]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, step]);

  const [touchX, setTouchX] = useState<number | null>(null);
  const current = index === null ? null : gallery[index];

  return (
    <>
      <ul className="grid auto-rows-[9.5rem] grid-flow-dense grid-cols-2 gap-3 sm:auto-rows-[12rem] md:gap-4 lg:auto-rows-[14rem] lg:grid-cols-4">
        {gallery.map((item, i) => (
          <Reveal
            as="li"
            key={item.image.src + i}
            delay={(i % 4) * 80}
            className={cn(item.span === "wide" && "col-span-2", item.span === "tall" && "row-span-2")}
          >
            <button
              type="button"
              onClick={() => setIndex(i)}
              className="group relative block size-full overflow-hidden rounded-card bg-forest text-left"
            >
              <Image
                src={item.image.src}
                alt={item.image.alt}
                fill
                sizes={item.span === "wide" ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"}
                className="img-zoom object-cover"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgb(9_42_28/0.75)_100%)] opacity-70 transition-opacity duration-500 group-hover:opacity-100"
              />
              <span className="absolute inset-x-4 bottom-3.5 flex items-end justify-between gap-3 text-beige">
                <span className="text-sm leading-snug font-medium transition-transform duration-500 ease-brand group-hover:-translate-y-1">
                  {item.caption}
                </span>
                <Expand
                  aria-hidden="true"
                  className="size-4 shrink-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />
              </span>
              <span className="sr-only">: open larger view</span>
            </button>
          </Reveal>
        ))}
      </ul>

      <Modal open={current !== null} onClose={close} label={current ? `Photo: ${current.caption}` : "Photo viewer"} size="full" tone="dark">
        {current && index !== null ? (
          <figure
            onTouchStart={(e) => setTouchX(e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchX === null) return;
              const dx = e.changedTouches[0].clientX - touchX;
              if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
              setTouchX(null);
            }}
          >
            <div className="relative h-[62dvh] bg-ink sm:h-[72dvh]">
              <Image
                key={current.image.src}
                src={current.image.src}
                alt={current.image.alt}
                fill
                sizes="(min-width: 1152px) 1152px, 100vw"
                className="animate-hero-settle object-contain"
              />
            </div>
            <figcaption className="flex items-center justify-between gap-4 p-4 sm:px-6">
              <span>
                <span className="block font-display text-lg">{current.caption}</span>
                <span className="text-sm text-beige/55" aria-live="polite">
                  {index + 1} / {count}
                </span>
              </span>
              <span className="flex gap-2">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Previous photo"
                  className="inline-flex size-11 items-center justify-center rounded-full border border-line-dark transition-colors hover:bg-lime hover:text-ink"
                >
                  <ArrowLeft className="size-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Next photo"
                  className="inline-flex size-11 items-center justify-center rounded-full border border-line-dark transition-colors hover:bg-lime hover:text-ink"
                >
                  <ArrowRight className="size-5" aria-hidden="true" />
                </button>
              </span>
            </figcaption>
          </figure>
        ) : null}
      </Modal>
    </>
  );
}
