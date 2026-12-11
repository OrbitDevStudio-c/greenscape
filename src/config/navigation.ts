import type { NavItem } from "@/types";
import { solutionGroups, solutionHref, solutionsByGroup } from "@/data/solutions";

/**
 * One-page site: every link is an in-page anchor, so nothing can 404.
 * Section ids live on the homepage components.
 */
export const mainNav: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Nursery", href: "#nursery" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Projects", href: "#projects" },
  { label: "Process", href: "#process" },
  { label: "Sustainability", href: "#sustainability" },
  { label: "Contact", href: "#contact" },
];

/** Primary header call to action. */
export const headerCta: NavItem = { label: "Get a Quote", href: "#contact" };

/** Footer: explore links. */
export const footerCompanyNav: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Our Nursery", href: "#nursery" },
  { label: "Gallery", href: "#gallery" },
  { label: "Projects", href: "#projects" },
  { label: "Our Process", href: "#process" },
  { label: "Sustainability", href: "#sustainability" },
  { label: "Plant Care Guides", href: "#guides" },
  { label: "FAQ", href: "#faq" },
];

/** Footer: service links, grouped by discipline (each opens its detail panel). */
export const footerSolutionGroups: { title: string; items: NavItem[] }[] = solutionGroups.map((g) => ({
  title: g.title,
  items: solutionsByGroup(g.id).map((s) => ({ label: s.title, href: solutionHref(s.slug) })),
}));
