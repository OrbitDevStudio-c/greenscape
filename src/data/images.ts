import type { ImageAsset } from "@/types";

/**
 * Central photography library.
 *
 * Source: Unsplash (https://unsplash.com/license) — free for commercial use,
 * no attribution required. Every image here has been visually reviewed for
 * relevance. Referencing images by key keeps them unique across the site and
 * makes replacing them with client photography a single-file change.
 *
 * Source URLs are capped at 2400px wide so the Next.js image optimiser
 * downloads a manageable original (Unsplash originals can exceed 6000px),
 * then serves AVIF/WebP at each responsive width.
 */
const unsplash = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=2400&q=80`;

export const images = {
  modernHomeGarden: {
    src: unsplash("1600585154340-be6161a56a0c"),
    alt: "Contemporary home at dusk with a manicured lawn and a mature tree lit from below",
  },
  cropRowsGolden: {
    src: unsplash("1586771107445-d3ca888129ff"),
    alt: "Neat rows of young crops stretching towards the horizon in warm evening light",
  },
  fieldSunrise: {
    src: unsplash("1500382017468-9049fed747ef"),
    alt: "Golden farmland at sunrise with the sun low on a clear horizon",
  },
  cornRowsLowAngle: {
    src: unsplash("1625246333195-78d9c38ad449"),
    alt: "Low-angle view along a row of young maize plants in rich soil",
  },
  modernLawn: {
    src: unsplash("1558904541-efa843a96f01"),
    alt: "Close-up of a dense, freshly cut lawn in front of a modern timber-clad building",
  },
  gardenPath: {
    src: unsplash("1585320806297-9794b3e4eeae"),
    alt: "Brick garden path framed by clipped hedges and flowering rose shrubs",
  },
  cottageGarden: {
    src: unsplash("1588880331179-bc9b93a8cb5e"),
    alt: "Stone house surrounded by layered planting, lawn and flowering borders",
  },
  raisedBeds: {
    src: unsplash("1591857177580-dc82b9ac4e1e"),
    alt: "Raised timber planting bed filled with leafy vegetables in a sunny garden",
  },
  seedlingTray: {
    src: unsplash("1466692476868-aef1dfb1e735"),
    alt: "Young seedlings sprouting in a modular propagation tray",
  },
  seedlingPots: {
    src: unsplash("1523348837708-15d4a09cfac2"),
    alt: "Overhead view of seedlings growing in rows of black nursery pots",
  },
  handPlanting: {
    src: unsplash("1530836369250-ef72a3f5cda8"),
    alt: "Hand gently placing a seedling into a propagation tray",
  },
  gardeningTools: {
    src: unsplash("1416879595882-3373a0480b5b"),
    alt: "Garden trowel resting in fresh potting soil beside a terracotta pot",
  },
} satisfies Record<string, ImageAsset>;

export type ImageKey = keyof typeof images;
