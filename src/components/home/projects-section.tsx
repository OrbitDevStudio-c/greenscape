import { projects } from "@/data/projects";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProjectsCarousel } from "./projects-carousel";
import { ProjectViewer } from "./project-viewer";

export function HomeProjects() {
  return (
    <Section id="projects" tone="beige" className="overflow-hidden">
      <SectionHeading
        index="05"
        eyebrow="Featured projects"
        title={
          <>
            Ideas we would love to <em>grow</em> with you.
          </>
        }
        lead="A selection of concept projects showing how nursery stock, design and green technology come together. These are illustrative concepts, not completed client commissions."
        className="mb-14"
      />
      <ProjectsCarousel projects={projects} />
      <ProjectViewer />
    </Section>
  );
}
