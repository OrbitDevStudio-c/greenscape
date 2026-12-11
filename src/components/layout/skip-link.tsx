/** First focusable element: lets keyboard users bypass the navigation. */
export function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only rounded-full bg-lime px-5 py-3 font-display text-sm font-medium text-ink shadow-lift focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60]"
    >
      Skip to main content
    </a>
  );
}
