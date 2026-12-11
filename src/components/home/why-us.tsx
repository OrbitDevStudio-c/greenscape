import Image from "next/image";
import { whyChooseUs } from "@/data/home";
import { images } from "@/data/images";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

/** Sticky heading + image on the left, a numbered list scrolling past on the right. */
export function HomeWhyUs() {
  return (
    <Section id="why-greenscape" tone="white">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-[calc(var(--spacing-header)+3rem)]">
            <SectionHeading
              index="06"
              eyebrow="Why GREENSCAPE"
              title={
                <>
                  Care you can see, from <em>root</em> to canopy.
                </>
              }
              lead="What makes working with a nursery-led team different."
            />
            <Reveal variant="mask" className="relative mt-10 hidden aspect-[5/4] overflow-hidden rounded-card lg:block">
              <Image
                src={images.pruningShrub.src}
                alt={images.pruningShrub.alt}
                fill
                sizes="40vw"
                className="object-cover"
              />
            </Reveal>
          </div>
        </div>

        <ol className="lg:col-span-7">
          {whyChooseUs.map((item, i) => (
            <Reveal
              as="li"
              key={item.title}
              className="group grid grid-cols-[3.5rem_1fr] gap-4 border-t border-line py-9 first:border-t-0 first:pt-0 md:grid-cols-[6rem_1fr] md:py-11 lg:first:pt-2"
            >
              <span className="font-display text-display-md text-line-strong transition-colors duration-500 group-hover:text-leaf">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-display text-2xl tracking-[-0.02em] md:text-[1.75rem]">{item.title}</h3>
                <p className="mt-3 max-w-lg text-lg leading-relaxed text-ink/65">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </Section>
  );
}
