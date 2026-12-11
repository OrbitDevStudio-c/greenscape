"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Feature } from "@/types";
import { cn } from "@/lib/utils";

/**
 * Interactive six-step timeline (tablet and up): a progress rail fills to
 * the active step and the detail panel swaps with a soft rise.
 * On phones every step is listed in full instead (no hidden content).
 */
export function ProcessTimeline({ steps }: { steps: Feature[] }) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const last = steps.length - 1;

  const go = (i: number, focus = false) => {
    const next = Math.max(0, Math.min(last, i));
    setActive(next);
    if (focus) tabRefs.current[next]?.focus();
  };

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const map: Record<string, number> = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: last };
    if (!(e.key in map)) return;
    e.preventDefault();
    go(map[e.key], true);
  };

  const step = steps[active];

  return (
    <>
      {/* Phones: full list */}
      <ol className="space-y-0 md:hidden">
        {steps.map((s, i) => (
          <li key={s.title} className="relative grid grid-cols-[2.5rem_1fr] gap-4 pb-10 last:pb-0">
            {i < last ? <span aria-hidden="true" className="absolute top-10 bottom-0 left-5 w-px bg-line-strong" /> : null}
            <span className="relative z-10 inline-flex size-10 items-center justify-center rounded-full bg-ink font-display text-sm text-lime">
              {i + 1}
            </span>
            <div className="pt-1.5">
              <h3 className="font-display text-xl">{s.title}</h3>
              <p className="mt-2 text-ink/65">{s.description}</p>
            </div>
          </li>
        ))}
      </ol>

      {/* Tablet and up: interactive */}
      <div className="hidden md:block">
        <div role="tablist" aria-label="Project stages" className="relative grid" style={{ gridTemplateColumns: `repeat(${steps.length}, 1fr)` }}>
          {/* Rail */}
          <div aria-hidden="true" className="absolute top-5 right-[calc(100%/12)] left-[calc(100%/12)] h-px bg-line-strong">
            <div
              className="h-full bg-leaf transition-[width] duration-700 ease-brand"
              style={{ width: `${(active / last) * 100}%` }}
            />
          </div>
          {steps.map((s, i) => {
            const selected = i === active;
            const done = i < active;
            return (
              <button
                key={s.title}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                role="tab"
                id={`step-tab-${i}`}
                aria-selected={selected}
                aria-controls="step-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => go(i)}
                onKeyDown={(e) => onKey(e, i)}
                className="group relative flex flex-col items-center gap-4 px-2 text-center"
              >
                <span
                  className={cn(
                    "relative z-10 inline-flex size-10 items-center justify-center rounded-full border font-display text-sm transition-all duration-500 ease-brand",
                    selected && "scale-110 border-ink bg-ink text-lime shadow-lift",
                    done && "border-leaf bg-leaf text-white",
                    !selected && !done && "border-line-strong bg-white text-ink/70 group-hover:border-ink group-hover:text-ink",
                  )}
                >
                  {i + 1}
                </span>
                <span
                  className={cn(
                    "font-display text-[0.9375rem] transition-colors duration-300",
                    selected ? "text-ink" : "text-ink/65 group-hover:text-ink",
                  )}
                >
                  {s.title}
                </span>
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          id="step-panel"
          aria-labelledby={`step-tab-${active}`}
          className="mt-14 grid grid-cols-12 items-center gap-8 rounded-panel border border-line bg-white p-10 lg:p-14"
        >
          {/* Decorative numeral rendered via CSS content: purely visual, not text */}
          <p
            key={`n-${active}`}
            aria-hidden="true"
            data-n={String(active + 1).padStart(2, "0")}
            className="animate-rise-in col-span-3 font-display text-[clamp(5rem,9vw,9rem)] leading-none tracking-[-0.06em] text-leaf/25 before:content-[attr(data-n)]"
          />
          <div key={`c-${active}`} className="animate-rise-in col-span-7">
            <p className="label-caps text-earth-ink">
              Stage {active + 1} of {steps.length}
            </p>
            <h3 className="mt-3 text-display-md">{step.title}</h3>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink/70">{step.description}</p>
          </div>
          <div className="col-span-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => go(active - 1)}
              disabled={active === 0}
              aria-label="Previous stage"
              className="inline-flex size-12 items-center justify-center rounded-full border border-line-strong transition-colors hover:bg-ink hover:text-beige disabled:pointer-events-none disabled:opacity-35"
            >
              <ArrowLeft className="size-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => go(active + 1)}
              disabled={active === last}
              aria-label="Next stage"
              className="inline-flex size-12 items-center justify-center rounded-full border border-line-strong transition-colors hover:bg-ink hover:text-beige disabled:pointer-events-none disabled:opacity-35"
            >
              <ArrowRight className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
