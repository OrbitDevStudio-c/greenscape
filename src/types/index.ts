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
  /** Optional photographer credit. */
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

/* ------------------------------------------------------------------ */
/* Solutions                                                           */
/* ------------------------------------------------------------------ */

export type SolutionGroup = "landscape" | "agritech";

export type SolutionSlug =
  // Landscape & Outdoor
  | "landscape-design"
  | "landscape-development"
  | "garden-design"
  | "garden-maintenance"
  | "lawn-development"
  | "outdoor-living"
  // Agriculture & Technology
  | "smart-agriculture"
  | "vertical-farming"
  | "greenhouses"
  | "smart-irrigation"
  | "plantation"
  | "green-consultancy";

export interface Solution {
  slug: SolutionSlug;
  group: SolutionGroup;
  title: string;
  /** One-line summary used on cards. */
  summary: string;
  /** Intro paragraph shown under the hero. */
  intro: string;
  /** The problem this solution addresses. */
  problem: string;
  description: string[];
  /** Lucide icon name, resolved in the UI layer. */
  icon: string;
  hero: ImageAsset;
  gallery: ImageAsset[];
  features: Feature[];
  benefits: Feature[];
  approach: Feature[];
  faqs: FaqItem[];
  relatedProjects: string[];
  seo: { title: string; description: string };
}

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */

export type ProjectCategory =
  | "residential"
  | "commercial"
  | "outdoor-living"
  | "smart-agriculture"
  | "vertical-farming"
  | "greenhouse"
  | "irrigation"
  | "plantation";

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  /** Location placeholder — replace with a real location when available. */
  location: string;
  projectType: string;
  summary: string;
  objectives: string[];
  concept: string[];
  proposedSolutions: string[];
  highlights: string[];
  cover: ImageAsset;
  gallery: ImageAsset[];
  solutions: SolutionSlug[];
  /** Demonstration projects are always labelled "Concept project" in the UI. */
  isSample: boolean;
}

/* ------------------------------------------------------------------ */
/* Insights                                                            */
/* ------------------------------------------------------------------ */

export type ArticleCategory =
  | "agri-tech"
  | "smart-farming"
  | "green-innovation"
  | "sustainable-agriculture"
  | "landscape-design"
  | "future-of-farming";

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  category: ArticleCategory;
  /** ISO date (YYYY-MM-DD). */
  publishedAt: string;
  author: string;
  cover: ImageAsset;
  /** Body as simple blocks to keep content portable. */
  body: ({ type: "p"; text: string } | { type: "h2"; text: string } | { type: "ul"; items: string[] })[];
  featured?: boolean;
}

/* ------------------------------------------------------------------ */
/* Trust content — always labelled as sample / illustrative           */
/* ------------------------------------------------------------------ */

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  isSample: boolean;
}

export interface Statistic {
  value: string;
  label: string;
  /** Illustrative metrics are always labelled as such in the UI. */
  isIllustrative: boolean;
}
