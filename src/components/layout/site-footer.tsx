import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { footerCompanyNav, footerSolutionGroups, legalNav } from "@/config/navigation";
import { formatAddress, mailtoUrl, telUrl, whatsappUrl } from "@/lib/utils";
import { Logo } from "@/components/ui/logo";
import { ButtonLink } from "@/components/ui/button";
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

const linkClass =
  "text-beige/75 transition-colors duration-300 hover:text-lime";

export function SiteFooter() {
  const socials = (Object.entries(siteConfig.social) as [keyof typeof siteConfig.social, string][]).filter(
    ([, url]) => url,
  );

  return (
    <footer data-tone="dark" className="relative isolate overflow-hidden bg-ink text-beige">
      <ContourPattern className="text-sage opacity-[0.06]" />

      {/* Lead-in */}
      <div className="container-site border-b border-line-dark py-16 md:py-20">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <p className="max-w-2xl font-display text-display-md text-beige">
            Have a landscape, garden or growing project in mind?{" "}
            <em className="font-serif font-normal text-lime italic">Let&rsquo;s talk it through.</em>
          </p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/contact" variant="accent" size="lg">
              Start your project
            </ButtonLink>
            <ButtonLink href={whatsappUrl()} external variant="ghost" size="lg" icon={<MessageCircle className="size-4" />}>
              WhatsApp
            </ButtonLink>
          </div>
        </div>
      </div>

      {/* Link grid */}
      <div className="container-site grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-3">
          <Link href="/" aria-label={`${siteConfig.name} home`} className="inline-block rounded-md">
            <Logo tone="light" showTagline />
          </Link>
          <p className="mt-6 max-w-sm text-[0.9375rem] leading-relaxed text-beige/70">{siteConfig.description}</p>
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

        <nav aria-label="Company" className="lg:col-span-2">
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
          <nav key={group.title} aria-label={group.title} className="lg:col-span-2">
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

        <div className="lg:col-span-3">
          <FooterHeading>Contact</FooterHeading>
          <address className="space-y-4 text-[0.9375rem] not-italic">
            <a href={telUrl()} className={`flex items-start gap-3 ${linkClass}`}>
              <Phone className="mt-0.5 size-4 shrink-0 text-sage" aria-hidden="true" />
              {siteConfig.contact.phoneDisplay}
            </a>
            <a href={mailtoUrl()} className={`flex items-start gap-3 [overflow-wrap:anywhere] ${linkClass}`}>
              <Mail className="mt-0.5 size-4 shrink-0 text-sage" aria-hidden="true" />
              {siteConfig.contact.email}
            </a>
            <p className="flex items-start gap-3 text-beige/75">
              <MapPin className="mt-0.5 size-4 shrink-0 text-sage" aria-hidden="true" />
              {formatAddress()}
            </p>
          </address>
        </div>
      </div>

      {/* Signature wordmark: sized in vw so it always spans, never overflows, the container */}
      <div className="container-site overflow-hidden" aria-hidden="true">
        <p className="border-t border-line-dark pt-10 font-display text-[min(12.6vw,11.75rem)] leading-[0.8] font-semibold tracking-[-0.05em] whitespace-nowrap text-beige/[0.07]">
          {siteConfig.name}
        </p>
      </div>

      {/* Legal */}
      <div className="container-site flex flex-col gap-4 py-8 text-[0.8125rem] text-beige/55 md:flex-row md:items-center md:justify-between">
        <p>
          &copy; <CopyrightYear /> {siteConfig.legalName}. All rights reserved.
        </p>
        {siteConfig.isDemo ? (
          <p className="md:text-center">
            Demonstration website: projects, testimonials and figures are illustrative samples.
          </p>
        ) : null}
        <ul className="flex gap-6">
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
