"use client";

import { useEffect, useRef, type ComponentPropsWithoutRef, type ElementType } from "react";

type RevealProps<T extends ElementType> = {
  as?: T;
  /** up (default) = fade + rise, fade = opacity only, mask = image wipe. */
  variant?: "up" | "fade" | "mask";
  /** Delay in ms, for staggering siblings. */
  delay?: number;
} & Omit<ComponentPropsWithoutRef<T>, "as">;

/**
 * Scroll-reveal wrapper. Styling lives in globals.css and only applies when
 * scripting is enabled and the user has not requested reduced motion, so
 * content is never hidden from no-JS visitors, crawlers or motion-sensitive users.
 */
export function Reveal<T extends ElementType = "div">({
  as,
  variant = "up",
  delay = 0,
  style,
  children,
  ...rest
}: RevealProps<T>) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      el.dataset.visible = "true";
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.dataset.visible = "true";
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.12 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const Tag = (as ?? "div") as ElementType;
  return (
    <Tag
      ref={ref}
      data-reveal={variant}
      style={{ ...style, "--reveal-delay": `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
