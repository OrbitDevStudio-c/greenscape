import Image from "next/image";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { finalCta } from "@/data/home";
import { formatAddress, mailtoUrl, telUrl, whatsappUrl } from "@/lib/utils";
import { Eyebrow, headingAccent } from "@/components/ui/section-heading";
import { RichText } from "@/components/ui/rich-text";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";
import { ContactForm } from "./contact-form";

/** Closing section: contact details on a photo panel beside the enquiry form. */
export function HomeContact() {
  const { contact } = siteConfig;
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-beige py-6 md:py-10">
      <div className="container-site">
        <div className="grid overflow-hidden rounded-panel bg-paper shadow-soft lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          {/* Info panel */}
          <div data-tone="dark" className="relative isolate overflow-hidden bg-ink p-6 text-beige sm:p-10 lg:p-12">
            <div className="absolute inset-0 -z-20">
              <Image src={finalCta.image.src} alt="" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
            </div>
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(160deg,rgb(9_42_28/0.96)_0%,rgb(9_42_28/0.86)_55%,rgb(9_42_28/0.7)_100%)]" />
            <Eyebrow index="13" tone="dark" className="mb-6">
              Contact
            </Eyebrow>
            <h2 id="contact-title" className={cn("text-display-lg text-beige [&_em]:text-lime", headingAccent)}>
              <RichText text={finalCta.title} />
            </h2>
            <p className="mt-5 max-w-md text-beige/75">{finalCta.lead}</p>

            <address className="mt-10 grid gap-5 text-[0.9375rem] not-italic">
              <a href={telUrl()} className="flex items-start gap-3 hover:text-lime">
                <Phone className="mt-0.5 size-4 shrink-0 text-lime" aria-hidden="true" />
                {contact.phoneDisplay}
              </a>
              <a href={mailtoUrl()} className="flex items-start gap-3 [overflow-wrap:anywhere] hover:text-lime">
                <Mail className="mt-0.5 size-4 shrink-0 text-lime" aria-hidden="true" />
                {contact.email}
              </a>
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 hover:text-lime">
                <MessageCircle className="mt-0.5 size-4 shrink-0 text-lime" aria-hidden="true" />
                Chat on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
              </a>
              <p className="flex items-start gap-3 text-beige/80">
                <MapPin className="mt-0.5 size-4 shrink-0 text-lime" aria-hidden="true" />
                {formatAddress()}
              </p>
              <div className="flex items-start gap-3 text-beige/80">
                <Clock className="mt-0.5 size-4 shrink-0 text-lime" aria-hidden="true" />
                <ul className="space-y-1">
                  {contact.hours.map((h) => (
                    <li key={h.days}>
                      <span className="text-beige">{h.days}:</span> {h.time}
                    </li>
                  ))}
                </ul>
              </div>
            </address>
            {siteConfig.isDemo ? (
              <p className="mt-10 border-t border-line-dark pt-5 text-xs text-beige/50">
                Demonstration website: the phone number, email and address shown are placeholders.
              </p>
            ) : null}
          </div>

          {/* Form */}
          <Reveal className="p-6 sm:p-10 lg:p-12">
            <h3 className="font-display text-2xl tracking-[-0.02em]">Tell us about your project</h3>
            <p className="mt-2 mb-8 text-[0.9375rem] text-ink/60">We usually reply within one working day.</p>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
