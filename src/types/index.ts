/**
 * Shared domain types. Content data files in `src/data` conform to these,
 * so pages and components stay decoupled from the actual content.
 */

export interface NavItem {
  label: string;
  href: string;
}

/** A remote or local image with mandatory descriptive alt text. */
export interface ImageAsset {
  src: string;
  alt: string;
  /** Optional photographer credit (e.g. for Unsplash attribution). */
  credit?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Feature {
  title: string;
  description: string;
}

export type ServiceSlug =
  | "landscape-design-planning"
  | "landscape-development"
  | "garden-design"
  | "garden-maintenance"
  | "agricultural-solutions"
  | "irrigation-solutions"
  | "lawn-development"
  | "plantation-tree-services"
  | "outdoor-space-development"
  | "green-consultancy";

export interface Service {
  slug: ServiceSlug;
  title: string;
  /** One-line summary used on cards. */
  summary: string;
  /** Intro paragraph shown under the service hero. */
  intro: string;
  /** Longer description paragraphs. */
  description: string[];
  /** Lucide icon name, resolved in the UI layer. */
  icon: string;
  hero: ImageAsset;
  gallery: ImageAsset[];
  features: Feature[];
  benefits: Feature[];
  approach: Feature[];
  faqs: FaqItem[];
  /** Slugs of related sample projects. */
  relatedProjects: string[];
  seo: { title: string; description: string };
}

export type ProjectCategory =
  | "residential"
  | "commercial"
  | "garden"
  | "outdoor-living"
  | "agricultural"
  | "plantation";

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  /** Location placeholder — replace with real location when available. */
  location: string;
  projectType: string;
  /** Short summary used on cards. */
  summary: string;
  description: string[];
  highlights: string[];
  cover: ImageAsset;
  gallery: ImageAsset[];
  /** Related service slugs. */
  services: ServiceSlug[];
  /** Demonstration projects are labelled as "Concept project" in the UI. */
  isSample: boolean;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  /** Sample testimonials are always labelled as such in the UI. */
  isSample: boolean;
}
