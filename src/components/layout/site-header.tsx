"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { headerCta, mainNav } from "@/config/navigation";
import { cn, isActivePath } from "@/lib/utils";
import { Logo } from "@/components/ui/logo";
import { ButtonLink } from "@/components/ui/button";
import { MobileMenu } from "./mobile-menu";

const ANNOUNCEMENT_KEY = "gs-announcement-dismissed";


/**
 * Fixed site header.
 *  - Transparent with light text over the dark page heroes, solid beige once scrolled.
 *  - Hides while scrolling down, reappears on scroll up (never while focused or menu open).
 *  - The announcement bar collapses on scroll and can be dismissed for the session.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [announcementOpen, setAnnouncementOpen] = useState(true);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (sessionStorage.getItem(ANNOUNCEMENT_KEY) === "1") setAnnouncementOpen(false);
  }, []);

  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const headerHasFocus = headerRef.current?.contains(document.activeElement) ?? false;
      if (y > 480 && y > lastY + 4 && !headerHasFocus) setHidden(true);
      else if (y < lastY - 4 || y <= 480) setHidden(false);
      lastY = y;
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu whenever the route changes (routes stay mounted via <Activity>).
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const dismissAnnouncement = useCallback(() => {
    sessionStorage.setItem(ANNOUNCEMENT_KEY, "1");
    setAnnouncementOpen(false);
  }, []);

  const solid = scrolled || menuOpen;
  const showAnnouncement = announcementOpen && !scrolled;

  return (
    <>
      <header
        ref={headerRef}
        onFocusCapture={() => setHidden(false)}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-brand",
          hidden && !menuOpen && "-translate-y-full",
        )}
      >
        {/* Announcement bar */}
        <div
          className={cn(
            "grid bg-ink text-beige transition-[grid-template-rows] duration-500 ease-brand",
            showAnnouncement ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
          )}
          inert={!showAnnouncement}
        >
          <div className="overflow-hidden">
            <div className="container-site flex min-h-10 items-center justify-center gap-x-4 gap-y-1 py-2 pr-10 text-[0.8125rem] sm:pr-12">
              <p className="text-beige/80">
                <span aria-hidden="true" className="mr-2 inline-block size-1.5 -translate-y-px rounded-full bg-lime" />
                {siteConfig.announcement.message}
              </p>
              <Link
                href={siteConfig.announcement.ctaHref}
                className="group hidden shrink-0 items-center gap-1.5 font-medium text-lime sm:inline-flex"
              >
                {siteConfig.announcement.ctaLabel}
                <ArrowRight aria-hidden="true" className="size-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <button
                type="button"
                onClick={dismissAnnouncement}
                aria-label="Dismiss announcement"
                className="absolute right-3 inline-flex size-8 items-center justify-center rounded-full text-beige/60 transition-colors hover:text-beige sm:right-5"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Main bar */}
        <div
          className={cn(
            "border-b transition-[background-color,border-color,color,backdrop-filter] duration-500 ease-brand",
            solid
              ? "border-line bg-beige/90 text-ink backdrop-blur-xl backdrop-saturate-150"
              : "border-transparent bg-transparent text-beige",
          )}
        >
          <div className="container-site flex h-(--spacing-header) items-center justify-between gap-6">
            <Link href="/" aria-label={`${siteConfig.name} home`} className="relative z-10 rounded-md">
              <Logo tone={solid ? "dark" : "light"} priority />
            </Link>

            <nav aria-label="Main" className="hidden xl:block">
              <ul className="flex items-center gap-1">
                {mainNav.map((item) => {
                  const active = isActivePath(pathname, item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "relative inline-flex h-10 items-center rounded-full px-3.5 font-display text-[0.9375rem] transition-colors duration-300",
                          solid ? "hover:bg-ink/5" : "hover:bg-beige/10",
                          active ? "font-medium" : solid ? "text-ink/75 hover:text-ink" : "text-beige/80 hover:text-beige",
                        )}
                      >
                        {item.label}
                        <span
                          aria-hidden="true"
                          className={cn(
                            "absolute bottom-1 left-1/2 size-1 -translate-x-1/2 rounded-full transition-[opacity,transform] duration-300",
                            solid ? "bg-leaf" : "bg-lime",
                            active ? "scale-100 opacity-100" : "scale-0 opacity-0",
                          )}
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="flex items-center gap-3">
              {/* Wrapper controls visibility so it can't conflict with the button's own display class */}
              <div className="hidden sm:block">
                <ButtonLink href={headerCta.href} variant={solid ? "solid" : "accent"}>
                  {headerCta.label}
                </ButtonLink>
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-label="Open menu"
                aria-haspopup="dialog"
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                className={cn(
                  "inline-flex size-11 items-center justify-center rounded-full border transition-colors xl:hidden",
                  solid ? "border-line-strong hover:bg-ink hover:text-beige" : "border-beige/30 hover:bg-beige hover:text-ink",
                )}
              >
                <Menu className="size-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} pathname={pathname} />
    </>
  );
}
