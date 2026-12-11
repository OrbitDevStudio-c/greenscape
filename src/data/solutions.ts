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
    highlights: ["Light-matched recommendations for every room","Plants acclimatised to indoor conditions before delivery","Decorative planters, placement and care cards on request"],
  },
  {
    slug: "outdoor-plants",
    group: "nursery",
    title: "Outdoor Ornamentals",
    summary:
      "Flowering shrubs, climbers, hedging, palms and groundcovers, hardened off and ready for gardens and landscapes.",
    image: images.alliumBorder,
    highlights: ["Flowering shrubs, climbers, palms, hedging and groundcovers","Hardened off so plants cope with sun, wind and rain","Advice on spacing, soil and seasonal care"],
  },
  {
    slug: "saplings-trees",
    group: "nursery",
    title: "Saplings & Trees",
    summary:
      "Fruit, shade and native forest saplings raised with healthy root systems for orchards, avenues and plantations.",
    image: images.saplingInHands,
    highlights: ["Fruit, shade, avenue and native forest species","Strong, unbound root systems for better establishment","Guidance on pit size, staking and early watering"],
  },
  {
    slug: "bulk-supply",
    group: "nursery",
    title: "Bulk & Project Supply",
    summary:
      "Planned plant supply for developers, landscapers, institutions and plantation drives, scheduled to each project phase.",
    image: images.seedlingPots,
    highlights: ["Quantities planned against your project schedule","Phased dispatch so plants arrive when sites are ready","Consistent sizing and quality across large orders"],
  },
  // ---- Landscape & Garden -------------------------------------------
  {
    slug: "landscape-design",
    group: "landscape",
    title: "Landscape Design & Build",
    summary:
      "Concept-to-completion landscapes for residences, campuses and commercial sites, planted from our own nursery stock.",
    image: images.modernHouseLandscape,
    highlights: ["Site study, concept layout and planting plan","Hardscape, lighting and irrigation coordinated with planting","Built by our team using our own nursery stock"],
  },
  {
    slug: "garden-maintenance",
    group: "landscape",
    title: "Garden Maintenance",
    summary:
      "Scheduled pruning, feeding, pest care and seasonal refreshes that keep gardens healthy long after handover.",
    image: images.pruningShrub,
    highlights: ["Pruning, feeding, weeding and pest care on a schedule","Seasonal planting refreshes and lawn care","Simple visit reports so you know what was done"],
  },
  {
    slug: "lawn-development",
    group: "landscape",
    title: "Lawn Development",
    summary:
      "Soil preparation, grass selection and establishment for dense, durable lawns suited to the local climate.",
    image: images.modernLawn,
    highlights: ["Soil testing, levelling and preparation","Grass varieties chosen for sun, shade and foot traffic","Establishment watering and first-season care plan"],
  },
  {
    slug: "outdoor-living",
    group: "landscape",
    title: "Outdoor Living Spaces",
    summary:
      "Terraces, courtyards, rooftop gardens and poolside planting that turn outdoor areas into places people use.",
    image: images.villaPoolGarden,
    highlights: ["Terraces, courtyards, rooftops and poolside gardens","Planters, screening and shade planting for privacy","Low-maintenance plant palettes that stay neat"],
  },
  // ---- Green Technology ---------------------------------------------
  {
    slug: "greenhouses",
    group: "green-tech",
    title: "Greenhouses & Polyhouses",
    summary:
      "Planning of protected growing structures that shield crops and nursery stock from heat, rain and pests.",
    image: images.seedlingTray,
    highlights: ["Polyhouse and shade-net structure planning","Ventilation, shading and misting concepts","Layouts for propagation, nursery stock or crops"],
  },
  {
    slug: "smart-irrigation",
    group: "green-tech",
    title: "Smart Irrigation",
    summary:
      "Drip, micro-sprinkler and sensor-led watering concepts that put water where roots need it, and no further.",
    image: images.rollingCropRows,
    highlights: ["Drip, micro-sprinkler and pop-up sprinkler design","Zones grouped by plant water needs","Timer and sensor-based scheduling concepts"],
  },
  {
    slug: "vertical-farming",
    group: "green-tech",
    title: "Vertical & Urban Growing",
    summary:
      "Stacked and indoor growing concepts for fresh produce and greenery where land is limited.",
    image: images.lushFoliage,
    highlights: ["Vertical gardens and green walls for buildings","Stacked growing concepts for leafy produce","Space-efficient layouts for urban sites"],
  },
  {
    slug: "green-consultancy",
    group: "green-tech",
    title: "Green Consultancy",
    summary:
      "Site assessment, plant selection and plantation planning for developers, institutions and agricultural projects.",
    image: images.fieldSunset,
    highlights: ["Site assessment and species selection","Plantation planning with spacing and aftercare","Clear recommendations before any investment"],
  },
];

export const solutionsByGroup = (group: SolutionGroup) => solutions.filter((s) => s.group === group);

/** In-page anchor that opens the service detail panel (one-page site). */
export const solutionHref = (slug: string) => `#service-${slug}`;
