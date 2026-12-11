"use client";

import { useEffect, useRef, type MouseEvent } from "react";
import { Mail, MessageCircle, Phone, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { headerCta, mainNav } from "@/config/navigation";
import { cn, mailtoUrl, telUrl, whatsappUrl } from "@/lib/utils";
import { scrollToSection } from "@/lib/hash";
import { Logo } from "@/components/ui/logo";
import { ContourPattern } from "@/components/ui/contour-pattern";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  activeId: string | null;
}

/**
 * Full-screen navigation built on the native <dialog> element, which
 * provides focus trapping, Escape-to-close and an inert background.
 */
export function MobileMenu({ open, onClose, activeId }: MobileMenuProps) {
  const ref = useRef<HTMLDialogElement>(null);

  // Close first (releases the scroll lock), then glide to the section.
  const go = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    onClose();
    requestAnimationFrame(() => scrollToSection(id));
  };

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      document.documentElement.style.overflow = "hidden";
    } else if (!open && dialog.open) {
      dialog.close();
    }
    if (!open) document.documentElement.style.overflow = "";
  }, [open]);

  // Native close (Escape key) must sync React state.
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const handleClose = () => {
      document.documentElement.style.overflow = "";
      onClose();
    };
    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, [onClose]);

  return (
    <dialog
      ref={ref}
      id="mobile-menu"
      aria-label="Site menu"
      data-tone="dark"
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-ink p-0 text-beige backdrop:bg-ink/60"
    >
      <ContourPattern className="text-sage opacity-[0.08]" />
      <div className="container-site flex min-h-full flex-col">
        <div className="flex h-(--spacing-header) shrink-0 items-center justify-between">
          <a href="#top" onClick={(e) => go(e, "top")} aria-label={`${siteConfig.name}: back to top`} className="rounded-md">
            <Logo tone="light" />
          </a>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="inline-flex size-11 items-center justify-center rounded-full border border-beige/30 transition-colors hover:bg-beige hover:text-ink"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Mobile" className="flex-1 py-8">
          <ul className="border-t border-line-dark">
            {[{ label: "Home", href: "#top" }, ...mainNav].map((item, i) => {
              const active = activeId === item.href.slice(1);
              return (
                <li
                  key={item.href}
                  className={cn("border-b border-line-dark", open && "animate-rise-in")}
                  style={{ animationDelay: `${60 + i * 45}ms` }}
                >
                  <a
                    href={item.href}
                    onClick={(e) => go(e, item.href.slice(1))}
                    aria-current={active ? "location" : undefined}
                    className="group flex items-baseline gap-5 py-4"
                  >
                    <span aria-hidden="true" className="label-caps w-6 text-sage/70">{String(i + 1).padStart(2, "0")}</span>
                    <span
                      className={cn(
                        "font-display text-[clamp(1.75rem,6vw,2.5rem)] leading-none tracking-[-0.03em] transition-colors duration-300",
                        active ? "text-lime" : "text-beige group-hover:text-lime",
                      )}
                    >
                      {item.label}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="shrink-0 space-y-6 pb-10">
          <a
            href={headerCta.href}
            onClick={(e) => go(e, headerCta.href.slice(1))}
            className="flex h-14 w-full items-center justify-center rounded-full bg-lime font-display font-medium text-ink transition-colors hover:bg-lime-soft sm:w-auto sm:px-8"
          >
            {headerCta.label}
          </a>
          <ul className="grid gap-3 text-sm text-beige/75 sm:grid-cols-3">
            <li>
              <a href={telUrl()} className="inline-flex items-center gap-2 hover:text-lime">
                <Phone className="size-4" aria-hidden="true" />
                {siteConfig.contact.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={mailtoUrl()} className="inline-flex items-center gap-2 hover:text-lime">
                <Mail className="size-4" aria-hidden="true" />
                {siteConfig.contact.email}
              </a>
            </li>
            <li>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-lime"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                WhatsApp us<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </dialog>
  );
}
