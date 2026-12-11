import type { NavItem } from "@/types";

/** Primary site navigation (header + mobile menu). Home is the logo link. */
export const mainNav: NavItem[] = [
  { label: "About", href: "/about" },
  { label: "Solutions", href: "/solutions" },
  { label: "Innovation", href: "/innovation" },
  { label: "Projects", href: "/projects" },
  { label: "Process", href: "/process" },
  { label: "Sustainability", href: "/sustainability" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

/** Primary header call to action. */
export const headerCta: NavItem = { label: "Get a Quote", href: "/contact" };

/** Footer: company links. */
export const footerCompanyNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Innovation", href: "/innovation" },
  { label: "Projects", href: "/projects" },
  { label: "Our Process", href: "/process" },
  { label: "Sustainability", href: "/sustainability" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

/**
 * Footer: solution links, grouped by discipline.
 * Phase 5 derives these from `src/data/solutions.ts`; until then they are
 * listed here so the footer is complete.
 */
export const footerSolutionGroups: { title: string; items: NavItem[] }[] = [
  {
    title: "Landscape & Outdoor",
    items: [
      { label: "Landscape Design", href: "/solutions/landscape-design" },
      { label: "Landscape Development", href: "/solutions/landscape-development" },
      { label: "Garden Design", href: "/solutions/garden-design" },
      { label: "Garden Maintenance", href: "/solutions/garden-maintenance" },
      { label: "Lawn Development", href: "/solutions/lawn-development" },
      { label: "Outdoor Living", href: "/solutions/outdoor-living" },
    ],
  },
  {
    title: "Agriculture & Technology",
    items: [
      { label: "Smart Agriculture", href: "/solutions/smart-agriculture" },
      { label: "Vertical Farming", href: "/solutions/vertical-farming" },
      { label: "Greenhouses", href: "/solutions/greenhouses" },
      { label: "Smart Irrigation", href: "/solutions/smart-irrigation" },
      { label: "Plantation & Trees", href: "/solutions/plantation" },
      { label: "Green Consultancy", href: "/solutions/green-consultancy" },
    ],
  },
];

/** Legal links (pages delivered in Phase 10). */
export const legalNav: NavItem[] = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Use", href: "/terms" },
];
