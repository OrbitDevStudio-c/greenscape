import Image from "next/image";
import { intro } from "@/data/home";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/section-heading";
import { ScrollTextReveal } from "@/components/ui/scroll-text-reveal";
import { Reveal } from "@/components/ui/reveal";
import { TextLink } from "@/components/ui/text-link";

/** Brand introduction: scroll-lit statement with an overlapping image composition. */
export function HomeIntro() {
  return (
    <Section id="about" tone="beige" aria-labelledby="about-title">
      <h2 id="about-title" className="sr-only">
        About GREENSCAPE
      </h2>
      <div className="grid gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <Eyebrow index="01" className="mb-8">
            {intro.eyebrow}
          </Eyebrow>
          <ScrollTextReveal
            text={intro.statement}
            className="font-display text-[clamp(1.625rem,1.2rem+1.6vw,2.625rem)] leading-[1.2] tracking-[-0.025em] text-ink"
          />
          <Reveal className="mt-10 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
            <p className="max-w-xl text-lg leading-relaxed text-ink/70">{intro.body}</p>
            <TextLink href="#process" tone="leaf">
              How we work
            </TextLink>
          </Reveal>
        </div>

        {/* Overlapping image composition */}
        <div className="relative lg:col-span-5">
          <Reveal variant="mask" className="relative ml-auto aspect-[4/5] w-[82%] overflow-hidden rounded-panel">
            <div className="parallax absolute inset-[-10%_0]">
              <Image
                src={intro.images.primary.src}
                alt={intro.images.primary.alt}
                fill
                sizes="(min-width: 1024px) 35vw, 80vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal
            variant="mask"
            delay={250}
            className="absolute bottom-[-8%] left-0 aspect-square w-[46%] overflow-hidden rounded-card border-[6px] border-beige shadow-lift"
          >
            <Image
              src={intro.images.secondary.src}
              alt={intro.images.secondary.alt}
              fill
              sizes="(min-width: 1024px) 20vw, 45vw"
              className="object-cover"
            />
          </Reveal>
        </div>
      </div>

      {/* Pillars */}
      <ol className="mt-28 grid gap-px overflow-hidden rounded-card border border-line bg-line md:grid-cols-3">
        {intro.pillars.map((pillar, i) => (
          <Reveal as="li" key={pillar.title} delay={i * 120} className="group bg-beige p-8 transition-colors duration-500 hover:bg-paper md:p-10">
            <span className="label-caps text-leaf-ink">0{i + 1}</span>
            <h3 className="mt-8 text-display-md">
              {pillar.title}
              <span className="text-leaf">.</span>
            </h3>
            <p className="mt-3 text-ink/70">{pillar.description}</p>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
