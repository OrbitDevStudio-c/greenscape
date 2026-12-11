import type { ArticleCategory, ArticleSummary } from "@/types";
import { images } from "./images";

/**
 * Original sample articles. Summaries are used on the homepage; full
 * article bodies and pages are added in Phase 8.
 */
export const articleCategoryLabels: Record<ArticleCategory, string> = {
  "plant-care": "Plant Care",
  "nursery-guides": "Nursery Guides",
  "landscape-design": "Landscape Design",
  "smart-growing": "Smart Growing",
  sustainability: "Sustainability",
};

export const articles: ArticleSummary[] = [
  {
    slug: "choosing-indoor-plants-for-your-light",
    title: "Choosing indoor plants for the light you actually have",
    excerpt:
      "Most indoor plants fail because of light, not watering. A simple way to read your room and pick plants that will thrive in it.",
    category: "plant-care",
    publishedAt: "2026-11-18",
    readingMinutes: 6,
    cover: images.indoorLiving,
  },
  {
    slug: "what-makes-a-healthy-sapling",
    title: "What makes a healthy sapling? A buyer's checklist",
    excerpt:
      "Root systems, stem strength and hardening off: what to look for before you plant trees that need to last for decades.",
    category: "nursery-guides",
    publishedAt: "2026-10-30",
    readingMinutes: 5,
    cover: images.pottedSeedling,
  },
  {
    slug: "drip-irrigation-for-gardens",
    title: "Drip irrigation for gardens: less water, healthier roots",
    excerpt:
      "How drip and micro-irrigation work, where they make sense in a home garden, and how to plan zones around plant needs.",
    category: "smart-growing",
    publishedAt: "2026-10-12",
    readingMinutes: 7,
    cover: images.cornRowsLowAngle,
  },
];

export const articleHref = (slug: string) => `/insights/${slug}`;
