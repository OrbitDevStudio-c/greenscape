import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { nurseryCollections, nurseryPromise } from "@/data/home";
import { solutionHref } from "@/data/solutions";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * The nursery, the heart of the business. Asymmetric bento grid:
 * one tall feature card and three supporting cards, each a link.
 */
export function HomeNursery() {
  return (
    <Section id="nursery" tone="paper">
      <SectionHeading
        index="02"
        eyebrow="From our nursery"
        title={
          <>
            Every great landscape starts with a <em>healthy</em> plant.
          </>
        }
        lead="Our nursery raises indoor plants, outdoor ornamentals and saplings with the care they need to establish quickly and keep thriving."
        aside={
          <ButtonLink href="/solutions/indoor-plants" variant="outline">
            Browse collections
          </ButtonLink>
        }
        className="mb-14 md:mb-20"
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-12 lg:grid-rows-2">
        {nurseryCollections.map((c, i) => {
          const feature = i === 0;
          return (
            <Reveal
              key={c.slug}
              delay={i * 100}
              className={cn(
                feature && "md:col-span-2 lg:col-span-5 lg:row-span-2",
                i === 1 && "lg:col-span-7",
                i === 2 && "lg:col-span-4",
                i === 3 && "lg:col-span-3",
              )}
            >
              <Link
                href={solutionHref(c.slug)}
                className={cn(
                  "group relative flex h-full min-h-[22rem] flex-col justify-end overflow-hidden rounded-card bg-ink text-beige",
                  feature && "min-h-[30rem] lg:min-h-full",
                )}
              >
                <Image
                  src={c.image.src}
                  alt={c.image.alt}
                  fill
                  sizes={feature ? "(min-width: 1024px) 40vw, 100vw" : "(min-width: 1024px) 30vw, (min-width: 768px) 50vw, 100vw"}
                  className="img-zoom object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[linear-gradient(180deg,transparent_25%,rgb(9_42_28/0.88)_100%)] transition-opacity duration-700 group-hover:opacity-90"
                />
                <span
                  aria-hidden="true"
                  className="absolute top-5 right-5 inline-flex size-11 items-center justify-center rounded-full bg-beige/15 text-beige backdrop-blur-md transition-all duration-500 ease-brand group-hover:rotate-45 group-hover:bg-lime group-hover:text-ink"
                >
                  <ArrowUpRight className="size-5" />
                </span>

                <div className="relative p-6 md:p-8">
                  <span className="label-caps text-lime">0{i + 1}</span>
                  <h3 className={cn("mt-3 font-display tracking-[-0.02em]", feature ? "text-display-md" : "text-2xl")}>
                    {c.title}
                  </h3>
                  <p className="mt-2 max-w-md text-[0.9375rem] text-beige/75">{c.description}</p>
                  <ul className="mt-5 flex flex-wrap gap-2" aria-label={`Examples: ${c.title}`}>
                    {c.examples.map((e) => (
                      <li key={e} className="rounded-full border border-white/20 px-3 py-1 text-xs text-beige/85 backdrop-blur-sm">
                        {e}
                      </li>
                    ))}
                  </ul>
                </div>
              </Link>
            </Reveal>
          );
        })}
      </div>

      {/* Nursery promise */}
      <ul className="mt-16 grid gap-8 border-t border-line pt-10 sm:grid-cols-2 lg:grid-cols-4">
        {nurseryPromise.map((p, i) => (
          <Reveal as="li" key={p.title} delay={i * 90} className="flex gap-4">
            <span className="mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-leaf/15 text-leaf-ink">
              <Check className="size-4" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-display text-lg font-medium">{p.title}</h3>
              <p className="mt-1 text-[0.9375rem] text-ink/65">{p.description}</p>
            </div>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
