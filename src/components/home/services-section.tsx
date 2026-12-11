import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { ContourPattern } from "@/components/ui/contour-pattern";
import { TextLink } from "@/components/ui/text-link";
import { ServicesExplorer } from "./services";

export function HomeServices() {
  return (
    <Section id="services" tone="ink" className="overflow-hidden">
      <ContourPattern className="text-sage opacity-[0.07]" />
      <SectionHeading
        index="03"
        eyebrow="What we do"
        tone="dark"
        title={
          <>
            From a single plant to an <em>entire</em> landscape.
          </>
        }
        lead="Twelve specialist services across three disciplines, delivered by one team that knows plants from the root up."
        aside={
          <TextLink href="/solutions" tone="lime">
            All solutions
          </TextLink>
        }
        className="mb-14"
      />
      <ServicesExplorer />
    </Section>
  );
}
