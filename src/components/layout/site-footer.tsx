import Link from "next/link";
import { Clock, Heart, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { footerCompanyNav, footerSolutionGroups, legalNav } from "@/config/navigation";
import { formatAddress, mailtoUrl, telUrl, whatsappUrl } from "@/lib/utils";
import { Logo } from "@/components/ui/logo";
import { ContourPattern } from "@/components/ui/contour-pattern";
import { CopyrightYear } from "./copyright-year";

const socialLabels: Record<keyof typeof siteConfig.social, string> = {
  instagram: "Instagram",
  facebook: "Facebook",
  linkedin: "LinkedIn",
  youtube: "YouTube",
  pinterest: "Pinterest",
};

function FooterHeading({ children }: { children: React.ReactNode }) {
  return <h2 className="label-caps mb-5 text-sage">{children}</h2>;
}

const linkClass = "text-beige/75 transition-colors duration-300 hover:text-lime";

export function SiteFooter() {
  const socials = (Object.entries(siteConfig.social) as [keyof typeof siteConfig.social, string][]).filter(
    ([, url]) => url,
  );
  const { contact } = siteConfig;

  return (
    <footer data-tone="dark" className="relative isolate mt-6 overflow-hidden bg-ink text-beige md:mt-10">
      <ContourPattern className="text-sage opacity-[0.06]" />

      {/* Brand + contact */}
      <div className="container-site grid gap-12 border-b border-line-dark py-16 md:py-20 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Link href="/" aria-label={`${siteConfig.name} home`} className="inline-block rounded-md">
            <Logo tone="light" showTagline />
          </Link>
          <p className="mt-6 max-w-md text-[0.9375rem] leading-relaxed text-beige/70">{siteConfig.description}</p>
          {socials.length > 0 ? (
            <ul className="mt-8 flex flex-wrap gap-2" aria-label="Social media">
              {socials.map(([key, url]) => (
                <li key={key}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 items-center rounded-full border border-line-dark px-4 text-sm text-beige/80 transition-colors hover:border-lime hover:text-lime"
                  >
                    {socialLabels[key]}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <div className="grid gap-10 sm:grid-cols-2 lg:col-span-7">
          <div>
            <FooterHeading>Get in touch</FooterHeading>
            <address className="space-y-4 text-[0.9375rem] not-italic">
              <a href={telUrl()} className={`flex items-start gap-3 ${linkClass}`}>
                <Phone className="mt-0.5 size-4 shrink-0 text-sage" aria-hidden="true" />
                {contact.phoneDisplay}
              </a>
              <a href={mailtoUrl()} className={`flex items-start gap-3 [overflow-wrap:anywhere] ${linkClass}`}>
                <Mail className="mt-0.5 size-4 shrink-0 text-sage" aria-hidden="true" />
                {contact.email}
              </a>
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className={`flex items-start gap-3 ${linkClass}`}>
                <MessageCircle className="mt-0.5 size-4 shrink-0 text-sage" aria-hidden="true" />
                Chat on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
              </a>
              <p className="flex items-start gap-3 text-beige/75">
                <MapPin className="mt-0.5 size-4 shrink-0 text-sage" aria-hidden="true" />
                {formatAddress()}
              </p>
            </address>
          </div>
          <div>
            <FooterHeading>Nursery hours</FooterHeading>
            <ul className="space-y-3 text-[0.9375rem]">
              {contact.hours.map((h) => (
                <li key={h.days} className="flex items-start gap-3 text-beige/75">
                  <Clock className="mt-0.5 size-4 shrink-0 text-sage" aria-hidden="true" />
                  <span>
                    <span className="block text-beige">{h.days}</span>
                    {h.time}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Link columns */}
      <div className="container-site grid grid-cols-2 gap-10 py-14 md:grid-cols-4">
        <nav aria-label="Company">
          <FooterHeading>Company</FooterHeading>
          <ul className="space-y-3 text-[0.9375rem]">
            {footerCompanyNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        {footerSolutionGroups.map((group) => (
          <nav key={group.title} aria-label={group.title}>
            <FooterHeading>{group.title}</FooterHeading>
            <ul className="space-y-3 text-[0.9375rem]">
              {group.items.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      {/* Signature wordmark: sized in vw so it always spans, never overflows, the container */}
      <div className="container-site overflow-hidden" aria-hidden="true">
        <p className="border-t border-line-dark pt-10 font-display text-[min(12.6vw,11.75rem)] leading-[0.8] font-semibold tracking-[-0.05em] whitespace-nowrap text-beige/[0.07]">
          {siteConfig.name}
        </p>
      </div>

      {/* Legal + credit */}
      <div className="container-site grid gap-4 py-8 text-[0.8125rem] text-beige/55 lg:grid-cols-[1fr_auto_1fr] lg:items-center">
        <p>
          &copy; <CopyrightYear /> {siteConfig.legalName}. All rights reserved.
          {siteConfig.isDemo ? (
            <span className="mt-1 block">Demonstration website: projects, testimonials and figures are samples.</span>
          ) : null}
        </p>
        <p className="lg:text-center">
          Made with <Heart className="inline size-3.5 -translate-y-px fill-lime text-lime" aria-label="love" /> in India by{" "}
          <a
            href={siteConfig.credit.url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-beige/85 underline decoration-lime/50 underline-offset-4 transition-colors hover:text-lime"
          >
            {siteConfig.credit.label}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </p>
        <ul className="flex gap-6 lg:justify-end">
          {legalNav.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="transition-colors hover:text-lime">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
