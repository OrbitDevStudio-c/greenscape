/**
 * GREENSCAPE — central business configuration.
 * Positioning: a plant nursery at the core, with landscape design and
 * green-technology services built on the plants it grows.
 *
 * ALL business details shown on the website come from this file.
 * The values below are DEMONSTRATION placeholders. Replace them with the
 * client's real details before going live — no other file needs editing.
 *
 * Placeholder conventions used:
 *  - Phone numbers use the reserved fictional 555-01xx range.
 *  - Email addresses use the reserved `.example` domain.
 */

export const siteConfig = {
  name: "GREENSCAPE",
  legalName: "GREENSCAPE Nursery & Green Solutions",
  tagline: "Innovating a Green World.",
  description:
    "GREENSCAPE is a plant nursery and green-solutions company: indoor and outdoor plants, saplings and bulk supply, landscape design and care, greenhouses and water-wise irrigation for homes, businesses and institutions.",

  /**
   * Absolute production URL, used for canonical links, Open Graph, sitemap and robots.
   * NEXT_PUBLIC_SITE_URL wins; on Vercel the production domain is used automatically.
   */
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")
  ).replace(/\/$/, ""),

  locale: "en-IN",

  /** Marks the site as a demonstration build (sample projects, sample testimonials). */
  isDemo: true,

  contact: {
    /** Human-readable phone number. */
    phoneDisplay: "+1 (555) 010-0123",
    /** Phone in E.164 format, used for tel: links. */
    phoneE164: "+15550100123",
    /** WhatsApp number: digits only, including country code. */
    whatsapp: "15550100123",
    whatsappMessage: "Hello GREENSCAPE, I would like to discuss a landscaping project.",
    email: "hello@greenscape.example",
    address: {
      street: "Address placeholder — Street & Building",
      city: "City",
      region: "State / Region",
      postalCode: "000000",
      country: "Country",
    },
    hours: [
      { days: "Monday – Friday", time: "9:00 AM – 6:00 PM" },
      { days: "Saturday", time: "10:00 AM – 2:00 PM" },
      { days: "Sunday", time: "Closed" },
    ],
    /** Google Maps embed URL. Leave empty to show the map placeholder. */
    mapEmbedUrl: "",
  },

  /** Social profiles. Empty strings are hidden automatically. */
  social: {
    instagram: "",
    facebook: "",
    linkedin: "",
    youtube: "",
    pinterest: "",
  },

  /** Website credit shown in the footer. */
  credit: {
    label: "OrbitDevStudio",
    url: "https://orbit-dev-studio.vercel.app/",
  },

  announcement: {
    message: "Fresh nursery stock every season: indoor plants, ornamentals and saplings.",
    ctaLabel: "Plan a visit",
    ctaHref: "#contact",
  },
} as const;

export type SiteConfig = typeof siteConfig;
