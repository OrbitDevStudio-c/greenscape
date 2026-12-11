import Image from "next/image";
import { sustainability } from "@/data/home";
import { headingAccent, Eyebrow } from "@/components/ui/section-heading";
import { RichText } from "@/components/ui/rich-text";
import { Reveal } from "@/components/ui/reveal";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** Immersive full-bleed band with a parallax forest and glass cards. */
export function HomeSustainability() {
  return (
    <section id="sustainability" data-tone="dark" className="relative isolate overflow-hidden bg-ink text-beige">
      <div className="absolute inset-0 -z-20 overflow-hidden">
        <div className="parallax absolute inset-[-12%_0]">
          <Image src={sustainability.image.src} alt={sustainability.image.alt} fill sizes="100vw" className="object-cover" />
        </div>
      </div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(9_42_28/0.88)_0%,rgb(9_42_28/0.55)_45%,rgb(9_42_28/0.92)_100%)]" />

      <div className="container-site section-y">
        <div className="max-w-3xl">
          <Eyebrow index="08" tone="dark" className="mb-6">
            {sustainability.eyebrow}
          </Eyebrow>
          <Reveal>
            <h2 className={cn("text-display-xl text-beige [&_em]:text-lime", headingAccent)}>
              <RichText text={sustainability.title} />
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-6 max-w-xl text-lead text-beige/80">{sustainability.lead}</p>
          </Reveal>
        </div>

        <ul className="mt-20 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {sustainability.points.map((p, i) => (
            <Reveal
              as="li"
              key={p.title}
              delay={i * 90}
              className="group rounded-card border border-white/12 bg-ink/35 p-6 backdrop-blur-xl transition-[background-color,border-color,transform] duration-500 ease-brand hover:-translate-y-1 hover:border-lime/40 hover:bg-ink/55"
            >
              <span className="label-caps text-lime">0{i + 1}</span>
              <h3 className="mt-10 font-display text-xl leading-snug">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-beige/70">{p.description}</p>
            </Reveal>
          ))}
        </ul>

        <div className="mt-14">
          <ButtonLink href="/sustainability" variant="ghost">
            Our sustainability approach
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
