import type { Feature, SolutionSlug, Statistic } from "@/types";
import { images } from "./images";

/**
 * Homepage copy. Kept separate from components so the content can be
 * edited without touching layout code.
 */

export const hero = {
  eyebrow: "Plant nursery · Landscape · Green technology",
  // Each string is one animated line; <em> words render in the accent serif.
  titleLines: ["Grown in our nursery.", "Rooted in your <em>landscape.</em>"],
  lead: "GREENSCAPE raises healthy plants and saplings, then brings them to life through thoughtful landscape design, sustainable gardening and smarter ways to grow.",
  image: images.lushFoliage,
  highlights: ["Nursery-raised plants", "Landscape design & care", "Water-wise growing"],
};

/** Scrolling plant ticker. */
export const plantTicker = [
  "Areca Palm",
  "Money Plant",
  "Bougainvillea",
  "Snake Plant",
  "Hibiscus",
  "Neem Sapling",
  "Monstera",
  "Ixora",
  "Mango Sapling",
  "Ficus",
  "Croton",
  "Jasmine",
  "Fern",
  "Bamboo Palm",
];

export const intro = {
  eyebrow: "Who we are",
  statement:
    "GREENSCAPE is a plant nursery at heart. We raise the plants ourselves, so every garden, landscape and plantation we touch starts with stock we know is healthy, and ends with spaces designed to keep it that way.",
  body: "From a single indoor plant to a campus-wide planting plan, we combine horticultural care with design thinking and modern growing methods. The result is greenery that looks right on day one and keeps improving with every season.",
  pillars: [
    { title: "Grow", description: "Nursery-raised plants and saplings, acclimatised before they leave us." },
    { title: "Design", description: "Landscapes planned around the plants, the site and how people use it." },
    { title: "Sustain", description: "Water-wise systems, native choices and aftercare that lasts." },
  ] satisfies Feature[],
  images: { primary: images.pottedPlantCollection, secondary: images.handsPlanting },
};

/** Nursery collections, shown as an asymmetric grid. */
export const nurseryCollections: {
  slug: SolutionSlug;
  title: string;
  description: string;
  examples: string[];
  image: (typeof images)[keyof typeof images];
}[] = [
  {
    slug: "indoor-plants",
    title: "Indoor & Office Plants",
    description: "Foliage plants acclimatised for indoor light, with care guidance for every one.",
    examples: ["Monstera", "Snake Plant", "Areca Palm", "Money Plant"],
    image: images.monsteraLeaves,
  },
  {
    slug: "outdoor-plants",
    title: "Outdoor Ornamentals",
    description: "Flowering shrubs, hedging and climbers, hardened off for outdoor conditions.",
    examples: ["Bougainvillea", "Hibiscus", "Ixora", "Jasmine"],
    image: images.floweringGarden,
  },
  {
    slug: "saplings-trees",
    title: "Saplings & Trees",
    description: "Fruit, shade and native saplings with strong, healthy root systems.",
    examples: ["Neem", "Mango", "Jamun", "Gulmohar"],
    image: images.pottedSeedling,
  },
  {
    slug: "bulk-supply",
    title: "Bulk & Project Supply",
    description: "Scheduled supply for developers, landscapers and plantation drives.",
    examples: ["Developers", "Institutions", "Plantation drives"],
    image: images.seedlingPots,
  },
];

export const nurseryPromise: Feature[] = [
  { title: "Healthy roots", description: "Plants are checked for root health and vigour before dispatch." },
  { title: "Acclimatised", description: "Stock is hardened off for the conditions it is going into." },
  { title: "Care guidance", description: "Every plant goes out with simple, practical care advice." },
  { title: "Delivery & planting", description: "Delivery and on-site planting can be arranged with your order." },
];

export const whyChooseUs: Feature[] = [
  {
    title: "Plants we grow ourselves",
    description:
      "Projects start from our own nursery stock, so quality is controlled from propagation to planting.",
  },
  {
    title: "Design with purpose",
    description:
      "Every layout is shaped by the site, the climate and how the space will actually be used.",
  },
  {
    title: "Quality execution",
    description:
      "Careful soil preparation, planting and finishing, carried out by people who know plants.",
  },
  {
    title: "Sustainable by default",
    description:
      "Native and climate-suited species, water-wise irrigation and responsible material choices.",
  },
  {
    title: "One accountable team",
    description:
      "Nursery, design, build and aftercare under one roof, with one point of contact throughout.",
  },
  {
    title: "Long-term support",
    description: "Maintenance plans and seasonal advice that keep landscapes healthy year after year.",
  },
];

/** Conceptual explanation of smart growing; not a claim of deployed technology. */
export const innovation = {
  eyebrow: "Innovation",
  title: "Where horticulture meets <em>smart</em> growing.",
  lead: "Good plants need the right conditions. These are the concepts we plan with when a project calls for more control over water, climate and growth.",
  loop: [
    { label: "Sense", description: "Soil moisture, temperature and light are measured where plants grow." },
    { label: "Understand", description: "Readings are compared with what each plant actually needs." },
    { label: "Act", description: "Water, shade and ventilation are adjusted precisely, not by guesswork." },
    { label: "Grow", description: "Plants develop more evenly, with less water and less waste." },
  ],
  topics: [
    "Intelligent monitoring",
    "Data-led growing decisions",
    "Resource optimisation",
    "Controlled growing environments",
    "Sustainable agricultural systems",
  ],
  disclaimer:
    "Concepts shown for illustration. Specific technologies are recommended per project after a site assessment.",
};

export const processSteps: Feature[] = [
  {
    title: "Consultation",
    description:
      "We listen to your goals, budget and timeline, and talk through what is possible for your space or project.",
  },
  {
    title: "Site assessment",
    description:
      "We study light, soil, drainage, water availability and how the space is used before recommending anything.",
  },
  {
    title: "Planning & design",
    description:
      "You receive a clear plan: layout, plant palette from our nursery, irrigation approach and a phased estimate.",
  },
  {
    title: "Execution",
    description:
      "Our team prepares the ground, installs systems and plants nursery-raised stock with care and clean finishing.",
  },
  {
    title: "Final inspection",
    description:
      "We walk the completed work with you, check every detail and hand over simple care guidance.",
  },
  {
    title: "Maintenance support",
    description:
      "Optional aftercare keeps plants healthy and the design looking as intended as the landscape matures.",
  },
];

export const sustainability = {
  eyebrow: "Sustainability",
  title: "Greener spaces that <em>give back</em> more than they take.",
  lead: "Sustainability is part of how we grow, design and maintain, not an add-on at the end.",
  points: [
    { title: "Water-conscious landscaping", description: "Planting zones grouped by water need, with drip and mulching to reduce waste." },
    { title: "Native plant considerations", description: "Native and climate-suited species that support local wildlife and need fewer inputs." },
    { title: "Responsible plantation", description: "Right species, right spacing and planned aftercare so planted trees survive." },
    { title: "Sustainable outdoor planning", description: "Permeable surfaces, shade and soil health considered from the first sketch." },
    { title: "Efficient irrigation concepts", description: "Scheduled, sensor-informed watering that matches what plants actually use." },
  ] satisfies Feature[],
  image: images.forestSunrise,
};

/**
 * Facts about how GREENSCAPE works (derived from this site's own content),
 * not claims of past achievements.
 */
export const workingFacts: Statistic[] = [
  { value: 3, label: "Disciplines under one roof: nursery, landscape and green technology", isIllustrative: false },
  { value: 12, label: "Specialist solutions, from a single plant to full plantations", isIllustrative: false },
  { value: 6, label: "Clear stages from first consultation to long-term care", isIllustrative: false },
  { value: 1, label: "Accountable team and point of contact for every project", isIllustrative: false },
];

export const finalCta = {
  title: "Let’s create something <em>naturally</em> beautiful.",
  lead: "Whether it is a single plant, a garden or a plantation, tell us what you have in mind and we will help you plan it.",
  image: images.fernTexture,
};

/** Photo gallery (opens in a full-screen viewer). `span` shapes the mosaic. */
export const gallery: { image: (typeof images)[keyof typeof images]; caption: string; span?: "tall" | "wide" }[] = [
  { image: images.pottedPlantCollection, caption: "Indoor foliage ready for new homes", span: "wide" },
  { image: images.fiddleLeafFig, caption: "Fiddle-leaf fig", span: "tall" },
  { image: images.calatheaLeaves, caption: "Calathea leaf patterns" },
  { image: images.seedlingTray, caption: "Propagation trays" },
  { image: images.alliumBorder, caption: "Flowering border planting", span: "tall" },
  { image: images.snakePlant, caption: "Snake plant, a low-light favourite" },
  { image: images.gardenPath, caption: "Clipped hedges and roses", span: "wide" },
  { image: images.succulents, caption: "Succulent rosettes" },
  { image: images.hangingPothos, caption: "Trailing pothos" },
  { image: images.raisedBeds, caption: "Raised kitchen-garden beds", span: "wide" },
  { image: images.cottageGarden, caption: "Layered residential garden", span: "tall" },
  { image: images.fernTexture, caption: "Fern fronds" },
];

export const faqs: { question: string; answer: string }[] = [
  {
    question: "Can I visit the nursery and choose plants in person?",
    answer:
      "Yes. You are welcome to walk the nursery during opening hours. If you let us know what you are looking for, we can set plants aside and have a horticulturist available to help.",
  },
  {
    question: "Do you deliver and plant on site?",
    answer:
      "Delivery and on-site planting can be arranged with your order, from a few indoor plants to full landscape and plantation supply.",
  },
  {
    question: "How do I know which plants suit my space?",
    answer:
      "Tell us about the light, the space and how much care you can give. We recommend plants that will genuinely thrive there, and every plant leaves with simple care guidance.",
  },
  {
    question: "Do you supply plants in bulk for projects?",
    answer:
      "Yes. We plan quantities and dispatch schedules with developers, landscapers, institutions and plantation drives so healthy stock arrives when each site is ready.",
  },
  {
    question: "Do you maintain gardens after they are built?",
    answer:
      "We offer scheduled maintenance covering pruning, feeding, pest care, lawn care and seasonal refreshes, so landscapes keep looking as intended.",
  },
  {
    question: "How does a project start?",
    answer:
      "With a conversation. Share your idea through the form below or on WhatsApp, and we will arrange a consultation and, where needed, a site visit.",
  },
];
