import { siteConfig } from "@/config/site";

type ClassValue = string | false | null | undefined;

/** Joins conditional class names. Intentionally dependency-free. */
export function cn(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(" ");
}

/** Builds an absolute URL from a site-relative path (for canonical/OG/sitemap). */
export function absoluteUrl(path = "/"): string {
  const normalised = path.startsWith("/") ? path : `/${path}`;
  return `${siteConfig.url}${normalised === "/" ? "" : normalised}`;
}

/** wa.me deep link with an optional pre-filled message. */
export function whatsappUrl(message: string = siteConfig.contact.whatsappMessage): string {
  const number = siteConfig.contact.whatsapp.replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function telUrl(phone: string = siteConfig.contact.phoneE164): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

export function mailtoUrl(email: string = siteConfig.contact.email, subject?: string): string {
  return subject ? `mailto:${email}?subject=${encodeURIComponent(subject)}` : `mailto:${email}`;
}

/** Single-line postal address from the site config. */
export function formatAddress(): string {
  const a = siteConfig.contact.address;
  return [a.street, a.city, a.region, a.postalCode, a.country].filter(Boolean).join(", ");
}

/** True when `href` is the current page or one of its ancestors (for active nav states). */
export function isActivePath(pathname: string, href: string): boolean {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}
