import type { ArticleCategory, ArticleSummary } from "@/types";
import { images } from "./images";

/**
 * Original plant-care guides, read in an in-page panel (one-page site).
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
    readingMinutes: 4,
    cover: images.indoorLiving,
    body: [
      { type: "p", text: "Before choosing a plant, spend a day noticing your light. Where does direct sun fall, and for how long? Is the brightest spot near a window, or further inside the room? Light, more than watering, decides whether an indoor plant thrives." },
      { type: "h3", text: "Three simple light zones" },
      { type: "ul", items: [
        "Bright, indirect light (near a window, no harsh sun on the leaves): monstera, fiddle-leaf fig, areca palm.",
        "Medium light (a few metres from a window): money plant, peace lily, philodendron.",
        "Low light (corridors, corners, offices): snake plant, ZZ plant, cast-iron plant.",
      ] },
      { type: "h3", text: "Water by the soil, not the calendar" },
      { type: "p", text: "Push a finger into the top few centimetres of soil. If it is dry, water thoroughly until it drains; if it is still damp, wait. Plants in lower light dry out slowly and need water far less often." },
      { type: "p", text: "When you buy from our nursery, tell us where the plant will live and we will match it to the light and send it home with a simple care card." },
    ],
  },
  {
    slug: "what-makes-a-healthy-sapling",
    title: "What makes a healthy sapling? A buyer's checklist",
    excerpt:
      "Root systems, stem strength and hardening off: what to look for before you plant trees that need to last for decades.",
    category: "nursery-guides",
    publishedAt: "2026-10-30",
    readingMinutes: 3,
    cover: images.pottedSeedling,
    body: [
      { type: "p", text: "A tree is a long-term investment, and the first year decides most of its future. A healthy sapling establishes faster, needs less care and is far more likely to survive." },
      { type: "h3", text: "Check before you plant" },
      { type: "ul", items: [
        "Roots: white or light-coloured tips, filling the bag without circling tightly around it.",
        "Stem: firm and upright, with no cracks, wounds or signs of borers.",
        "Leaves: even colour without heavy spotting, yellowing or pests underneath.",
        "Size: a balanced plant, not one that is tall and spindly for its container.",
        "Hardening off: saplings should be used to outdoor sun before planting.",
      ] },
      { type: "p", text: "Plant at the start of the rains where possible, water deeply through the first dry season and protect young trees from grazing. For plantation drives, we plan species, spacing and aftercare together with sapling supply." },
    ],
  },
  {
    slug: "drip-irrigation-for-gardens",
    title: "Drip irrigation for gardens: less water, healthier roots",
    excerpt:
      "How drip and micro-irrigation work, where they make sense in a home garden, and how to plan zones around plant needs.",
    category: "smart-growing",
    publishedAt: "2026-10-12",
    readingMinutes: 4,
    cover: images.cornRowsLowAngle,
    body: [
      { type: "p", text: "Drip irrigation delivers water slowly, directly to the root zone. Less water is lost to evaporation and run-off, leaves stay dry (which reduces disease) and weeds between plants get less water." },
      { type: "h3", text: "Plan by zones" },
      { type: "p", text: "Group plants with similar water needs on the same line: lawns, shrubs, pots and trees all need different amounts. Zoning lets each area run for the right time instead of over-watering everything to satisfy the thirstiest plant." },
      { type: "ul", items: [
        "Shrubs and beds: inline drip lines under a layer of mulch.",
        "Pots and planters: individual drippers with adjustable flow.",
        "Lawns: pop-up sprinklers or micro-sprinklers on their own zone.",
        "Trees: a ring of drippers that is widened as the canopy grows.",
      ] },
      { type: "p", text: "A simple timer adds consistency, and soil-moisture sensors can skip watering after rain. We design irrigation together with planting so both work from day one." },
    ],
  },
];

/** In-page anchor that opens the guide reader. */
export const articleHref = (slug: string) => `#guide-${slug}`;
