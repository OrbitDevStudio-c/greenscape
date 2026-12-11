import type { SolutionGroup, SolutionSummary } from "@/types";
import { images } from "./images";

/**
 * All GREENSCAPE solutions, grouped by discipline.
 * The nursery is the core business; landscape and green-technology
 * services build on the plants it grows.
 * Full page content for each solution is added in Phase 5.
 */
export const solutionGroups: { id: SolutionGroup; title: string; tagline: string }[] = [
  {
    id: "nursery",
    title: "Nursery",
    tagline: "Healthy, nursery-raised plants and saplings for homes, projects and plantations.",
  },
  {
    id: "landscape",
    title: "Landscape & Garden",
    tagline: "Outdoor spaces designed, built and cared for around the right plants.",
  },
  {
    id: "green-tech",
    title: "Green Technology",
    tagline: "Smarter ways to grow: controlled environments and water-wise systems.",
  },
];

export const solutions: SolutionSummary[] = [
  // ---- Nursery -----------------------------------------------------
  {
    slug: "indoor-plants",
    group: "nursery",
    title: "Indoor & Office Plants",
    summary:
      "Acclimatised foliage plants for homes, offices and hospitality spaces, matched to the light and care each space can offer.",
    image: images.pottedPlantCollection,
  },
  {
    slug: "outdoor-plants",
    group: "nursery",
    title: "Outdoor Ornamentals",
    summary:
      "Flowering shrubs, climbers, hedging, palms and groundcovers, hardened off and ready for gardens and landscapes.",
    image: images.alliumBorder,
  },
  {
    slug: "saplings-trees",
    group: "nursery",
    title: "Saplings & Trees",
    summary:
      "Fruit, shade and native forest saplings raised with healthy root systems for orchards, avenues and plantations.",
    image: images.saplingInHands,
  },
  {
    slug: "bulk-supply",
    group: "nursery",
    title: "Bulk & Project Supply",
    summary:
      "Planned plant supply for developers, landscapers, institutions and plantation drives, scheduled to each project phase.",
    image: images.seedlingPots,
  },
  // ---- Landscape & Garden -------------------------------------------
  {
    slug: "landscape-design",
    group: "landscape",
    title: "Landscape Design & Build",
    summary:
      "Concept-to-completion landscapes for residences, campuses and commercial sites, planted from our own nursery stock.",
    image: images.modernHouseLandscape,
  },
  {
    slug: "garden-maintenance",
    group: "landscape",
    title: "Garden Maintenance",
    summary:
      "Scheduled pruning, feeding, pest care and seasonal refreshes that keep gardens healthy long after handover.",
    image: images.pruningShrub,
  },
  {
    slug: "lawn-development",
    group: "landscape",
    title: "Lawn Development",
    summary:
      "Soil preparation, grass selection and establishment for dense, durable lawns suited to the local climate.",
    image: images.modernLawn,
  },
  {
    slug: "outdoor-living",
    group: "landscape",
    title: "Outdoor Living Spaces",
    summary:
      "Terraces, courtyards, rooftop gardens and poolside planting that turn outdoor areas into places people use.",
    image: images.villaPoolGarden,
  },
  // ---- Green Technology ---------------------------------------------
  {
    slug: "greenhouses",
    group: "green-tech",
    title: "Greenhouses & Polyhouses",
    summary:
      "Planning of protected growing structures that shield crops and nursery stock from heat, rain and pests.",
    image: images.seedlingTray,
  },
  {
    slug: "smart-irrigation",
    group: "green-tech",
    title: "Smart Irrigation",
    summary:
      "Drip, micro-sprinkler and sensor-led watering concepts that put water where roots need it, and no further.",
    image: images.rollingCropRows,
  },
  {
    slug: "vertical-farming",
    group: "green-tech",
    title: "Vertical & Urban Growing",
    summary:
      "Stacked and indoor growing concepts for fresh produce and greenery where land is limited.",
    image: images.lushFoliage,
  },
  {
    slug: "green-consultancy",
    group: "green-tech",
    title: "Green Consultancy",
    summary:
      "Site assessment, plant selection and plantation planning for developers, institutions and agricultural projects.",
    image: images.fieldSunset,
  },
];

export const solutionsByGroup = (group: SolutionGroup) => solutions.filter((s) => s.group === group);

export const solutionHref = (slug: string) => `/solutions/${slug}`;
