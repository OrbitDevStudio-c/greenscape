import type { NavItem } from "@/types";
import { solutionGroups, solutionHref, solutionsByGroup } from "@/data/solutions";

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

/** Footer: solution links, grouped by discipline (derived from the solutions data). */
export const footerSolutionGroups: { title: string; items: NavItem[] }[] = solutionGroups.map((g) => ({
  title: g.title,
  items: solutionsByGroup(g.id).map((s) => ({ label: s.title, href: solutionHref(s.slug) })),
}));

/** Legal links (pages delivered in Phase 10). */
export const legalNav: NavItem[] = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Use", href: "/terms" },
];
