import { testimonials } from "@/data/testimonials";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/section-heading";
import { ContourPattern } from "@/components/ui/contour-pattern";
import { TestimonialSlider } from "./testimonials";

export function HomeTestimonials() {
  return (
    <Section id="testimonials" tone="ink" className="overflow-hidden">
      <ContourPattern className="text-sage opacity-[0.06]" />
      <div className="mb-14 flex flex-wrap items-center justify-between gap-4">
        <Eyebrow index="09" tone="dark">
          Client voices
        </Eyebrow>
        <p className="text-sm text-sage">Sample testimonials shown for demonstration.</p>
      </div>
      <h2 className="sr-only">Sample testimonials</h2>
      <TestimonialSlider items={testimonials} />
    </Section>
  );
}
