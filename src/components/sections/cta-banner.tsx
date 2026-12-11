import Image from "next/image";
import { MessageCircle } from "lucide-react";
import type { ImageAsset } from "@/types";
import { ButtonLink } from "@/components/ui/button";
import { headingAccent } from "@/components/ui/section-heading";
import { RichText } from "@/components/ui/rich-text";
import { Reveal } from "@/components/ui/reveal";
import { whatsappUrl, cn } from "@/lib/utils";

interface CtaBannerProps {
  title: string;
  lead: string;
  image: ImageAsset;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
}

/**
 * Closing call to action, reused at the end of every page.
 * A rounded image panel inset within the page, with the lime CTA.
 */
export function CtaBanner({
  title,
  lead,
  image,
  primary = { label: "Start your project", href: "/contact" },
  secondary = { label: "Contact our team", href: "/contact" },
}: CtaBannerProps) {
  return (
    <section aria-label="Get in touch" className="bg-beige py-6 md:py-10">
      <div className="container-site">
        <Reveal variant="mask" className="relative isolate overflow-hidden rounded-panel bg-ink text-beige" data-tone="dark">
          <div className="absolute inset-0 -z-20 overflow-hidden">
            <div className="parallax absolute inset-[-12%_0]">
              <Image src={image.src} alt="" fill sizes="(min-width: 1320px) 1224px, 100vw" className="object-cover" />
            </div>
          </div>
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgb(9_42_28/0.95)_0%,rgb(9_42_28/0.75)_50%,rgb(9_42_28/0.4)_100%)]" />

          <div className="px-6 py-20 sm:px-12 md:py-28 lg:px-20 lg:py-32">
            <h2 className={cn("max-w-3xl text-display-xl text-beige [&_em]:text-lime", headingAccent)}>
              <RichText text={title} />
            </h2>
            <p className="mt-6 max-w-xl text-lead text-beige/80">{lead}</p>
            <div className="mt-10 flex flex-wrap gap-3 sm:gap-4">
              <ButtonLink href={primary.href} variant="accent" size="lg">
                {primary.label}
              </ButtonLink>
              <ButtonLink href={secondary.href} variant="ghost" size="lg">
                {secondary.label}
              </ButtonLink>
              <ButtonLink
                href={whatsappUrl()}
                external
                variant="ghost"
                size="lg"
                icon={<MessageCircle className="size-4" />}
              >
                WhatsApp
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
