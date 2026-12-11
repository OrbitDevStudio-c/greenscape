import { plantTicker } from "@/data/home";
import { LogoMark } from "@/components/ui/logo";

/**
 * Infinite ticker of plants grown in the nursery. The list is rendered
 * twice and the track slides by half its width for a seamless loop.
 * Pauses on hover; static for reduced-motion users.
 */
export function PlantTicker() {
  const items = [...plantTicker, ...plantTicker];
  return (
    <section aria-label="Plants from our nursery" className="overflow-hidden border-y border-line-dark bg-forest py-5 text-beige">
      <p className="sr-only">From our nursery: {plantTicker.join(", ")}.</p>
      <div className="group flex" aria-hidden="true">
        <ul className="animate-marquee flex shrink-0 items-center gap-10 pr-10 group-hover:[animation-play-state:paused] [--marquee-duration:55s]">
          {items.map((plant, i) => (
            <li key={i} className="flex items-center gap-10 whitespace-nowrap">
              <span className="font-display text-xl tracking-[-0.01em] md:text-2xl">
                {i % 3 === 1 ? <em className="font-serif font-normal text-lime italic">{plant}</em> : plant}
              </span>
              <LogoMark className="size-5 text-sage/50" dotClassName="fill-lime/60" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
