import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { NavItem } from "@/types";
import { absoluteUrl, cn } from "@/lib/utils";

/**
 * Visible breadcrumb trail plus schema.org BreadcrumbList structured data.
 * Pass the trail without "Home"; it is prepended automatically.
 * The last item is the current page and is not linked.
 */
export function Breadcrumbs({
  items,
  tone = "light",
  className,
}: {
  items: NavItem[];
  tone?: "light" | "dark";
  className?: string;
}) {
  const trail: NavItem[] = [{ label: "Home", href: "/" }, ...items];
  const dark = tone === "dark";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.label,
      item: absoluteUrl(item.href),
    })),
  };

  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className={cn("flex flex-wrap items-center gap-1.5 text-sm", dark ? "text-beige/70" : "text-ink/70")}>
        {trail.map((item, i) => {
          const isLast = i === trail.length - 1;
          return (
            <li key={item.href} className="flex items-center gap-1.5">
              {isLast ? (
                <span aria-current="page" className={dark ? "text-beige" : "text-ink"}>
                  {item.label}
                </span>
              ) : (
                <>
                  <Link
                    href={item.href}
                    className={cn("transition-colors", dark ? "hover:text-lime" : "hover:text-leaf-ink")}
                  >
                    {item.label}
                  </Link>
                  <ChevronRight aria-hidden="true" className="size-3.5 opacity-60" />
                </>
              )}
            </li>
          );
        })}
      </ol>
      <script
        type="application/ld+json"
        // JSON.stringify output with "<" escaped cannot break out of the script tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </nav>
  );
}
