import { Plus } from "lucide-react";
import { faqs } from "@/data/home";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

/** FAQ built on native <details>, so it works without JavaScript. */
export function HomeFaq() {
  return (
    <Section id="faq" tone="beige">
      <div className="grid gap-12 lg:grid-cols-12">
        <SectionHeading
          index="12"
          eyebrow="Questions"
          title={
            <>
              Good to <em>know</em>.
            </>
          }
          lead="Quick answers to what people ask us most. Anything else, just ask."
          className="lg:sticky lg:top-32 lg:col-span-5 lg:self-start"
        />
        <ul className="border-t border-line lg:col-span-7">
          {faqs.map((f, i) => (
            <Reveal as="li" key={f.question} delay={i * 60} className="border-b border-line">
              <details name="faq" className="group" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-display text-lg leading-snug tracking-[-0.015em] md:text-xl [&::-webkit-details-marker]:hidden">
                  {f.question}
                  <span
                    aria-hidden="true"
                    className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-line-strong transition-all duration-500 ease-brand group-open:rotate-45 group-open:border-ink group-open:bg-ink group-open:text-beige"
                  >
                    <Plus className="size-4" />
                  </span>
                </summary>
                <p className="max-w-2xl pb-7 text-ink/70 animate-rise-in">{f.answer}</p>
              </details>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  );
}
