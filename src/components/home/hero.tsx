import Image from "next/image";
import Link from "next/link";
import { Clock } from "lucide-react";
import { hero } from "@/data/home";
import { siteConfig } from "@/config/site";
import { ButtonLink } from "@/components/ui/button";
import { Eyebrow, headingAccent } from "@/components/ui/section-heading";
import { RichText } from "@/components/ui/rich-text";
import { cn } from "@/lib/utils";

/**
 * Full-screen cinematic hero.
 * Motion: image settles in and drifts on scroll (CSS scroll timeline),
 * headline lines rise from masks in sequence, content fades as you scroll away.
 */
export function HomeHero() {
  const today = siteConfig.contact.hours[0];

  return (
    <section data-tone="dark" className="relative isolate flex min-h-svh overflow-hidden bg-ink text-beige">
      {/* Photograph */}
      <div className="absolute inset-0 -z-20 overflow-hidden">
        <div className="hero-parallax absolute inset-[-6%_0_-12%_0]">
          <Image
            src={hero.image.src}
            alt={hero.image.alt}
            fill
            preload
            fetchPriority="high"
            sizes="100vw"
            quality={75}
            className="animate-hero-settle object-cover"
          />
        </div>
      </div>
      {/* Scrims: vertical for nav/base legibility, lateral for the type column */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(9_42_28/0.6)_0%,rgb(9_42_28/0.15)_30%,rgb(9_42_28/0.35)_60%,rgb(9_42_28/0.95)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(9_42_28/0.75)_0%,rgb(9_42_28/0.3)_50%,transparent_80%)]"
      />

      <div className="container-site hero-content-scroll flex flex-col justify-end pt-[calc(var(--spacing-header)+6rem)] pb-10 md:pb-12">
        <div className="grid items-end gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="animate-rise-in">
              <Eyebrow tone="dark" className="mb-7">
                {hero.eyebrow}
              </Eyebrow>
            </div>

            <h1 className={cn("text-display-2xl text-beige [&_em]:text-lime", headingAccent)}>
              {hero.titleLines.map((line, i) => (
                <span key={line} className="line-mask">
                  <span className="line-inner" style={{ "--line-delay": `${200 + i * 140}ms` } as React.CSSProperties}>
                    <RichText text={line} />
                  </span>
                </span>
              ))}
            </h1>

            <p className="animate-rise-in mt-8 max-w-xl text-lead text-beige/80 [animation-delay:550ms]">{hero.lead}</p>

            <div className="animate-rise-in mt-10 flex flex-wrap gap-3 [animation-delay:700ms] sm:gap-4">
              <ButtonLink href="#nursery" variant="accent" size="lg">
                Explore the nursery
              </ButtonLink>
              <ButtonLink href="/contact" variant="ghost" size="lg">
                Discuss your project
              </ButtonLink>
            </div>
          </div>

          {/* Visit card */}
          <div className="animate-rise-in hidden [animation-delay:900ms] lg:col-span-4 lg:flex lg:justify-end">
            <div className="w-full max-w-xs rounded-card border border-white/15 bg-ink/35 p-6 backdrop-blur-xl">
              <p className="label-caps flex items-center gap-2 text-lime">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-lime opacity-60" />
                  <span className="relative inline-flex size-2 rounded-full bg-lime" />
                </span>
                Visit the nursery
              </p>
              <p className="mt-4 font-display text-xl leading-snug">
                Walk the rows, meet the plants and talk to our horticulturists.
              </p>
              <p className="mt-4 flex items-center gap-2 text-sm text-beige/70">
                <Clock className="size-4" aria-hidden="true" />
                {today.days}: {today.time}
              </p>
              <Link
                href="/contact"
                className="mt-5 inline-flex items-center gap-2 font-display text-sm font-medium text-lime hover:underline"
              >
                Plan a visit
              </Link>
            </div>
          </div>
        </div>

        {/* Base strip */}
        <div className="animate-rise-in mt-14 flex items-center justify-between gap-6 border-t border-white/15 pt-6 [animation-delay:1000ms]">
          <ul className="flex flex-wrap gap-x-8 gap-y-2 text-sm text-beige/75">
            {hero.highlights.map((h) => (
              <li key={h} className="flex items-center gap-2.5">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-lime" />
                {h}
              </li>
            ))}
          </ul>
          <a
            href="#intro"
            className="group hidden shrink-0 items-center gap-3 text-sm text-beige/75 transition-colors hover:text-beige md:inline-flex"
          >
            Scroll to explore
            <span className="relative flex h-10 w-6 justify-center overflow-hidden rounded-full border border-white/30">
              <span className="animate-scroll-cue mt-1.5 h-2.5 w-0.5 rounded-full bg-lime" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
