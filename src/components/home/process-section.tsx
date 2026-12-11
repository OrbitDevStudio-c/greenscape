import { processSteps } from "@/data/home";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProcessTimeline } from "./process-timeline";

export function HomeProcess() {
  return (
    <Section id="process" tone="paper">
      <SectionHeading
        index="08"
        eyebrow="How we work"
        title={
          <>
            A clear path from first idea to <em>flourishing</em> space.
          </>
        }
        lead="Six simple stages, so you always know what happens next and who is responsible for it."
        className="mb-16"
      />
      <ProcessTimeline steps={processSteps} />
    </Section>
  );
}
