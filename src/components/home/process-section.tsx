import { processSteps } from "@/data/home";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import { ProcessTimeline } from "./process-timeline";

export function HomeProcess() {
  return (
    <Section id="process" tone="paper">
      <SectionHeading
        index="07"
        eyebrow="How we work"
        title={
          <>
            A clear path from first idea to <em>flourishing</em> space.
          </>
        }
        lead="Six simple stages, so you always know what happens next and who is responsible for it."
        aside={
          <TextLink href="/process" tone="leaf">
            Our full process
          </TextLink>
        }
        className="mb-16"
      />
      <ProcessTimeline steps={processSteps} />
    </Section>
  );
}
