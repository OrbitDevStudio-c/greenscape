"use client";

import { useEffect } from "react";

/**
 * One-page deep links. Calls `onMatch(rest)` when the URL hash is
 * `#<prefix>-<rest>`, on load and whenever the hash changes.
 * e.g. prefix "service" + "#service-indoor-plants" → onMatch("indoor-plants").
 */
export function useHashTarget(prefix: string, onMatch: (value: string) => void) {
  useEffect(() => {
    const check = () => {
      const hash = decodeURIComponent(window.location.hash.slice(1));
      if (hash.startsWith(`${prefix}-`)) onMatch(hash.slice(prefix.length + 1));
    };
    check();
    window.addEventListener("hashchange", check);
    return () => window.removeEventListener("hashchange", check);
  }, [prefix, onMatch]);
}

/** Removes the hash without scrolling, so the same link can be used again. */
export function clearHash() {
  if (window.location.hash) {
    history.replaceState(null, "", window.location.pathname + window.location.search);
  }
}

/** Smoothly scrolls to a section id (respects reduced motion) and updates the URL. */
export function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  history.replaceState(null, "", `#${id}`);
}

/** Event used to pre-select a service in the contact form from anywhere on the page. */
export const ENQUIRE_EVENT = "greenscape:enquire";

export function enquireAbout(topic: string) {
  window.dispatchEvent(new CustomEvent(ENQUIRE_EVENT, { detail: topic }));
  // Let any open dialog close first, then scroll.
  requestAnimationFrame(() => scrollToSection("contact"));
}
