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

export type SolutionGroup = "nursery" | "landscape" | "green-tech";

export type SolutionSlug =
  // Nursery
  | "indoor-plants"
  | "outdoor-plants"
  | "saplings-trees"
  | "bulk-supply"
  // Landscape & Garden
  | "landscape-design"
  | "garden-maintenance"
  | "lawn-development"
  | "outdoor-living"
  // Green Technology
  | "greenhouses"
  | "smart-irrigation"
  | "vertical-farming"
  | "green-consultancy";

/** Card-level solution data (used on the homepage, footer and listings). */
export interface SolutionSummary {
  slug: SolutionSlug;
  group: SolutionGroup;
  title: string;
  summary: string;
  image: ImageAsset;
  /** Key points shown in the in-page detail panel. */
  highlights: string[];
}

/** Full solution page content (Phase 5). */
export interface Solution extends SolutionSummary {
  /** Intro paragraph shown under the hero. */
  intro: string;
  /** The problem this solution addresses. */
  problem: string;
  description: string[];
  /** Lucide icon name, resolved in the UI layer. */
  icon: string;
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
  | "institutional"
  | "outdoor-living"
  | "nursery"
  | "greenhouse"
  | "plantation";

/** Card-level project data. */
export interface ProjectSummary {
  slug: string;
  title: string;
  category: ProjectCategory;
  /** Location placeholder: replace with a real location when available. */
  location: string;
  summary: string;
  cover: ImageAsset;
  /** Key design ideas shown in the in-page detail panel. */
  highlights: string[];
  /** Demonstration projects are always labelled "Concept project" in the UI. */
  isSample: boolean;
}

/** Full project page content (Phase 7). */
export interface Project extends ProjectSummary {
  projectType: string;
  objectives: string[];
  concept: string[];
  proposedSolutions: string[];
  highlights: string[];
  gallery: ImageAsset[];
  solutions: SolutionSlug[];
}

/* ------------------------------------------------------------------ */
/* Insights                                                            */
/* ------------------------------------------------------------------ */

export type ArticleCategory =
  | "plant-care"
  | "nursery-guides"
  | "landscape-design"
  | "smart-growing"
  | "sustainability";

/** Card-level article data. */
export interface ArticleSummary {
  slug: string;
  title: string;
  excerpt: string;
  category: ArticleCategory;
  /** ISO date (YYYY-MM-DD). */
  publishedAt: string;
  readingMinutes: number;
  cover: ImageAsset;
  /** Short article body shown in the in-page reader. */
  body: ArticleBlock[];
}

export type ArticleBlock = { type: "p"; text: string } | { type: "h3"; text: string } | { type: "ul"; items: string[] };

/** Full article content (Phase 8). */
export interface Article extends ArticleSummary {
  author: string;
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
  /** Numeric part, animated on scroll. */
  value: number;
  suffix?: string;
  label: string;
  /** Illustrative metrics are always labelled as such in the UI. */
  isIllustrative: boolean;
}
