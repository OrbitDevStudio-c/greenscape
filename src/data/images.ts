import type { ImageAsset } from "@/types";

/**
 * Central photography library.
 *
 * Source: Unsplash (https://unsplash.com/license): free for commercial use,
 * no attribution required. Every image here has been visually reviewed for
 * relevance. Referencing images by key keeps them unique across the site and
 * makes replacing them with client photography a single-file change.
 *
 * Photos are self-hosted in /public/images (downloaded from Unsplash at
 * 2000px), so pages never depend on a third-party server at runtime and
 * next/image serves optimised WebP at each responsive width.
 * The original Unsplash photo ID is kept beside each entry for provenance.
 */
const photo = (file: string) => `/images/${file}.jpg`;

export const images = {
  /* ---- Nursery ---------------------------------------------------- */
  lushFoliage: {
    // unsplash.com photo-1470058869958-2a77ade41c02
    src: photo("lush-foliage"),
    alt: "Dense, glossy tropical foliage growing under soft daylight",
  },
  pottedPlantCollection: {
    // unsplash.com photo-1592150621744-aca64f48394a
    src: photo("potted-plant-collection"),
    alt: "A collection of healthy potted indoor plants of different sizes grouped together",
  },
  fiddleLeafFig: {
    // unsplash.com photo-1453904300235-0f2f60b15b5d
    src: photo("fiddle-leaf-fig"),
    alt: "Young fiddle-leaf fig tree in a woven basket against a light wall",
  },
  monsteraLeaves: {
    // unsplash.com photo-1525498128493-380d1990a112
    src: photo("monstera-leaves"),
    alt: "Large split leaves of a Monstera deliciosa",
  },
  calatheaLeaves: {
    // unsplash.com photo-1491147334573-44cbb4602074
    src: photo("calathea-leaves"),
    alt: "Striped calathea leaves in close-up",
  },
  fernTexture: {
    // unsplash.com photo-1497250681960-ef046c08a56e
    src: photo("fern-texture"),
    alt: "Overhead view of vivid green fern fronds",
  },
  succulents: {
    // unsplash.com photo-1446071103084-c257b5f70672
    src: photo("succulents"),
    alt: "Rosettes of blue-green succulents growing closely together",
  },
  snakePlant: {
    // unsplash.com photo-1611211232932-da3113c5b960
    src: photo("snake-plant"),
    alt: "Snake plant with upright variegated leaves in a white pot",
  },
  hangingPothos: {
    // unsplash.com photo-1598880940080-ff9a29891b85
    src: photo("hanging-pothos"),
    alt: "Trailing pothos in a hanging planter",
  },
  pottedSeedling: {
    // unsplash.com photo-1591958911259-bee2173bdccc
    src: photo("potted-seedling"),
    alt: "Young pothos cutting with bright new leaves in a small nursery pot",
  },
  saplingInHands: {
    // unsplash.com photo-1622383563227-04401ab4e5ea
    src: photo("sapling-in-hands"),
    alt: "Gloved hands holding a young sapling with its root ball of soil",
  },
  handsPlanting: {
    // unsplash.com photo-1590682680695-43b964a3ae17
    src: photo("hands-planting"),
    alt: "Hands pressing soil around a tiny seedling planted in the ground",
  },
  seedlingTray: {
    // unsplash.com photo-1466692476868-aef1dfb1e735
    src: photo("seedling-tray"),
    alt: "Young seedlings sprouting in a modular propagation tray",
  },
  seedlingPots: {
    // unsplash.com photo-1523348837708-15d4a09cfac2
    src: photo("seedling-pots"),
    alt: "Overhead view of seedlings growing in rows of black nursery pots",
  },
  handPlanting: {
    // unsplash.com photo-1530836369250-ef72a3f5cda8
    src: photo("hand-planting"),
    alt: "Hand gently placing a seedling into a propagation tray",
  },
  gardeningTools: {
    // unsplash.com photo-1416879595882-3373a0480b5b
    src: photo("gardening-tools"),
    alt: "Garden trowel resting in fresh potting soil beside a terracotta pot",
  },

  /* ---- Landscape & garden ----------------------------------------- */
  modernHomeGarden: {
    // unsplash.com photo-1600585154340-be6161a56a0c
    src: photo("modern-home-garden"),
    alt: "Contemporary home at dusk with a manicured lawn and a mature tree lit from below",
  },
  modernHouseLandscape: {
    // unsplash.com photo-1600566753190-17f0baa2a6c3
    src: photo("modern-house-landscape"),
    alt: "Modern timber-and-glass house with a gravel drive and low ornamental planting",
  },
  villaPoolGarden: {
    // unsplash.com photo-1613490493576-7fde63acd811
    src: photo("villa-pool-garden"),
    alt: "White contemporary villa with a pool terrace and landscaped surroundings",
  },
  floweringGarden: {
    // unsplash.com photo-1598902108854-10e335adac99
    src: photo("flowering-garden"),
    alt: "Lush garden with layered greenery, ferns and flowering shrubs",
  },
  alliumBorder: {
    // unsplash.com photo-1534710961216-75c88202f43e
    src: photo("allium-border"),
    alt: "Purple allium flowers rising from a mixed planting border",
  },
  gardenPath: {
    // unsplash.com photo-1585320806297-9794b3e4eeae
    src: photo("garden-path"),
    alt: "Brick garden path framed by clipped hedges and flowering rose shrubs",
  },
  modernLawn: {
    // unsplash.com photo-1558904541-efa843a96f01
    src: photo("modern-lawn"),
    alt: "Close-up of a dense, freshly cut lawn in front of a modern timber-clad building",
  },
  pruningShrub: {
    // unsplash.com photo-1617576683096-00fc8eecb3af
    src: photo("pruning-shrub"),
    alt: "Gardener in gloves pruning a conifer shrub with secateurs",
  },
  indoorLiving: {
    // unsplash.com photo-1600210492486-724fe5c67fb0
    src: photo("indoor-living"),
    alt: "Bright living room styled with large indoor plants",
  },
  raisedBeds: {
    // unsplash.com photo-1591857177580-dc82b9ac4e1e
    src: photo("raised-beds"),
    alt: "Raised timber planting bed filled with leafy vegetables in a sunny garden",
  },
  cottageGarden: {
    // unsplash.com photo-1588880331179-bc9b93a8cb5e
    src: photo("cottage-garden"),
    alt: "Stone house surrounded by layered planting, lawn and flowering borders",
  },

  /* ---- Agriculture & green technology ----------------------------- */
  cropRowsGolden: {
    // unsplash.com photo-1586771107445-d3ca888129ff
    src: photo("crop-rows-golden"),
    alt: "Neat rows of young crops stretching towards the horizon in warm evening light",
  },
  rollingCropRows: {
    // unsplash.com photo-1574323347407-f5e1ad6d020b
    src: photo("rolling-crop-rows"),
    alt: "Rolling hills planted with long, even rows of green crops",
  },
  fieldSunset: {
    // unsplash.com photo-1620200423727-8127f75d7f53
    src: photo("field-sunset"),
    alt: "Low green crop field stretching to the horizon at sunset",
  },
  cornRowsLowAngle: {
    // unsplash.com photo-1625246333195-78d9c38ad449
    src: photo("corn-rows-low-angle"),
    alt: "Low-angle view along a row of young maize plants in rich soil",
  },
  agriDrone: {
    // unsplash.com photo-1508614589041-895b88991e3e
    src: photo("agri-drone"),
    alt: "White quadcopter drone hovering close to the camera",
  },
  solarField: {
    // unsplash.com photo-1558449028-b53a39d100fc
    src: photo("solar-field"),
    alt: "Solar panel array installed on green grass under a clear blue sky",
  },
  aerialTractor: {
    // unsplash.com photo-1615811361523-6bd03d7748e7
    src: photo("aerial-tractor"),
    alt: "Aerial view of a tractor preparing a field, leaving a trail of dust",
  },

  /* ---- Nature & sustainability ------------------------------------ */
  forestLight: {
    // unsplash.com photo-1441974231531-c6227db76b6e
    src: photo("forest-light"),
    alt: "Sunlight filtering through tall trees onto a forest path",
  },
  forestSunrise: {
    // unsplash.com photo-1523712999610-f77fbcfc3843
    src: photo("forest-sunrise"),
    alt: "Golden sunrise beams streaming through a forest",
  },
} satisfies Record<string, ImageAsset>;

export type ImageKey = keyof typeof images;
