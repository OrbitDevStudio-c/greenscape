import { workingFacts } from "@/data/home";
import { Section } from "@/components/ui/section";
import { CountUp } from "@/components/ui/count-up";
import { Reveal } from "@/components/ui/reveal";
import { DemoLabel } from "@/components/ui/badge";

/**
 * "How we work" in numbers. These describe the service structure shown on
 * this site, not past achievements; illustrative figures would be labelled.
 */
export function HomeFacts() {
  const hasIllustrative = workingFacts.some((f) => f.isIllustrative);
  return (
    <Section tone="beige" spacing="compact" aria-label="GREENSCAPE at a glance">
      <dl className="grid gap-px overflow-hidden rounded-card bg-line sm:grid-cols-2 lg:grid-cols-4">
        {workingFacts.map((f, i) => (
          <Reveal key={f.label} delay={i * 100} className="flex flex-col-reverse justify-end gap-4 bg-beige p-8 lg:p-10">
            <dt className="max-w-[16rem] text-[0.9375rem] text-ink/65">{f.label}</dt>
            <dd className="font-display text-[clamp(3.5rem,2.5rem+3vw,5.5rem)] leading-none tracking-[-0.05em] text-forest">
              <CountUp value={f.value} suffix={f.suffix} />
            </dd>
          </Reveal>
        ))}
      </dl>
      {hasIllustrative ? <DemoLabel kind="illustrative" className="mt-6" /> : null}
    </Section>
  );
}
