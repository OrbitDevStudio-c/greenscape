import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { GalleryGrid } from "./gallery";

export function HomeGallery() {
  return (
    <Section id="gallery" tone="beige">
      <SectionHeading
        index="04"
        eyebrow="Gallery"
        title={
          <>
            A walk through the <em>green</em>.
          </>
        }
        lead="Foliage, flowers, propagation and gardens: a look at the kind of plants and spaces we grow and design. Tap any photo to view it larger."
        className="mb-12 md:mb-16"
      />
      <GalleryGrid />
    </Section>
  );
}
