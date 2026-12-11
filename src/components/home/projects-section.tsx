import { projects } from "@/data/projects";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { ProjectsCarousel } from "./projects-carousel";

export function HomeProjects() {
  return (
    <Section id="projects" tone="beige" className="overflow-hidden">
      <SectionHeading
        index="04"
        eyebrow="Featured projects"
        title={
          <>
            Ideas we would love to <em>grow</em> with you.
          </>
        }
        lead="A selection of concept projects showing how nursery stock, design and green technology come together. These are illustrative concepts, not completed client commissions."
        aside={
          <ButtonLink href="/projects" variant="outline">
            View all projects
          </ButtonLink>
        }
        className="mb-14"
      />
      <ProjectsCarousel projects={projects} />
    </Section>
  );
}
