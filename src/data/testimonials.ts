import type { Testimonial } from "@/types";

/**
 * SAMPLE testimonials for demonstration only. They are not real customer
 * reviews and are always labelled "Sample testimonial" in the interface.
 * Replace with genuine, attributable client feedback before going live.
 */
export const testimonials: Testimonial[] = [
  {
    quote:
      "We came in for a few indoor plants and left with a plan for the whole terrace. Every plant was explained, from light to watering, and they are still thriving months later.",
    name: "Sample Client",
    role: "Homeowner · Residential terrace",
    isSample: true,
  },
  {
    quote:
      "Plant supply arrived in the phases we agreed, healthy and well-rooted, which kept our landscape contractor on schedule across the whole site.",
    name: "Sample Client",
    role: "Project Manager · Commercial development",
    isSample: true,
  },
  {
    quote:
      "The plantation plan covered species, spacing and aftercare, not just sapling supply. That follow-through is what made the drive worthwhile.",
    name: "Sample Client",
    role: "Coordinator · Institutional plantation drive",
    isSample: true,
  },
];
