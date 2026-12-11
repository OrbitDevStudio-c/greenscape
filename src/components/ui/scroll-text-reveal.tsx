"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * Editorial statement whose words brighten one by one as the paragraph
 * scrolls through the viewport. Text is fully readable without JS and for
 * reduced-motion users; only opacity is animated (no layout work).
 */
export function ScrollTextReveal({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(" ");

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const spans = Array.from(el.querySelectorAll<HTMLSpanElement>("[data-word]"));
    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the top of the paragraph reaches 85% of the viewport, 1 when its bottom reaches 45%.
      const start = vh * 0.85;
      const end = vh * 0.45;
      const progress = Math.min(Math.max((start - rect.top) / (start - end + rect.height), 0), 1);
      const lit = progress * spans.length;
      spans.forEach((span, i) => {
        const o = Math.min(Math.max(lit - i, 0), 1);
        span.style.opacity = String(0.18 + o * 0.82);
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <p ref={ref} className={cn(className)}>
      {words.map((word, i) => (
        <span key={i} data-word className="transition-opacity duration-300">
          {word}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
}
