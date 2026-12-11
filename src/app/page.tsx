import { images } from "@/data/images";
import { PageHero } from "@/components/ui/page-hero";
import { ButtonLink } from "@/components/ui/button";

/**
 * Temporary homepage built from design-system components.
 * Replaced by the full homepage in Phase 3.
 */
export default function HomePage() {
  return (
    <PageHero
      eyebrow="Landscape × Agri-Tech"
      title={
        <>
          Creating beautiful spaces. <em>Engineering</em> a greener future.
        </>
      }
      lead="We bring landscape design, sustainable gardening and intelligent agricultural systems together to shape better outdoor and growing environments."
      image={images.modernHomeGarden}
    >
      <ButtonLink href="/solutions" variant="accent" size="lg">
        Explore our solutions
      </ButtonLink>
      <ButtonLink href="/contact" variant="ghost" size="lg">
        Discuss your project
      </ButtonLink>
    </PageHero>
  );
}
