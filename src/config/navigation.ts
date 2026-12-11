import type { NavItem } from "@/types";

/** Primary site navigation (header + mobile menu). */
export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Our Process", href: "/process" },
  { label: "Sustainability", href: "/sustainability" },
  { label: "Contact", href: "/contact" },
];

/** Primary header call to action. */
export const headerCta: NavItem = { label: "Get a Quote", href: "/contact" };

/** Footer quick links. */
export const footerNav: NavItem[] = [
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Our Process", href: "/process" },
  { label: "Sustainability", href: "/sustainability" },
  { label: "Contact", href: "/contact" },
];
