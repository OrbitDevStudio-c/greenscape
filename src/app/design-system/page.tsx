import type { Metadata } from "next";
import { images } from "@/data/images";
import { PageHero } from "@/components/ui/page-hero";
import { Section } from "@/components/ui/section";
import { SectionHeading, Eyebrow } from "@/components/ui/section-heading";
import { Button, ButtonLink } from "@/components/ui/button";
import { TextLink } from "@/components/ui/text-link";
import { Badge, DemoLabel } from "@/components/ui/badge";
import { Reveal } from "@/components/ui/reveal";
import { ContourPattern } from "@/components/ui/contour-pattern";
import { Logo } from "@/components/ui/logo";

/**
 * Internal design-system reference. Not linked from the site and excluded
 * from search indexing; kept so the brand can be reviewed in isolation.
 */
export const metadata: Metadata = {
  title: "Design System",
  description: "GREENSCAPE brand and component reference.",
  robots: { index: false, follow: false },
};

const palette = [
  { name: "Deep Green / Ink", token: "ink", hex: "#092A1C", className: "bg-ink", dark: true, use: "Primary dark, body text" },
  { name: "Forest Green", token: "forest", hex: "#153D2B", className: "bg-forest", dark: true, use: "Secondary dark surface" },
  { name: "Leaf Green", token: "leaf", hex: "#6B9B54", className: "bg-leaf", dark: true, use: "Decorative, text on dark" },
  { name: "Electric Lime", token: "lime", hex: "#B7F34A", className: "bg-lime", dark: false, use: "CTAs & highlights on dark" },
  { name: "Muted Sage", token: "sage", hex: "#A6B49A", className: "bg-sage", dark: false, use: "Secondary text on dark" },
  { name: "Warm Beige", token: "beige", hex: "#F2EFE5", className: "bg-beige", dark: false, use: "Primary light surface" },
  { name: "Paper", token: "paper", hex: "#F7F6F0", className: "bg-paper", dark: false, use: "Alternate light surface" },
  { name: "Earth Brown", token: "earth", hex: "#987653", className: "bg-earth", dark: true, use: "Warm accent, large text" },
];

export default function DesignSystemPage() {
  return (
    <>
      <PageHero
        size="compact"
        eyebrow="Brand reference"
        title={
          <>
            The GREENSCAPE <em>design system</em>
          </>
        }
        lead="Landscape craft meets agricultural technology: deep greens and warm earth from the landscape, electric lime and precise type from technology."
        image={images.cornRowsLowAngle}
        breadcrumbs={[{ label: "Design System", href: "/design-system" }]}
      />

      {/* Logo */}
      <Section tone="paper" spacing="compact">
        <SectionHeading index="01" eyebrow="Identity" title="Logo" size="md" className="mb-10" />
        <div className="grid gap-4 md:grid-cols-2">
          <div className="flex h-48 items-center justify-center rounded-card border border-line bg-beige">
            <Logo showTagline />
          </div>
          <div className="flex h-48 items-center justify-center rounded-card bg-ink">
            <Logo tone="light" showTagline />
          </div>
        </div>
      </Section>

      {/* Colour */}
      <Section spacing="compact">
        <SectionHeading index="02" eyebrow="Colour" title="Palette" size="md" className="mb-10" />
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {palette.map((c) => (
            <li key={c.token} className="overflow-hidden rounded-card border border-line bg-white">
              <div className={`h-28 ${c.className}`} />
              <div className="p-4">
                <p className="font-display font-medium">{c.name}</p>
                <p className="mt-1 font-mono text-xs text-ink/60">
                  {c.hex} · {c.token}
                </p>
                <p className="mt-2 text-sm text-ink/70">{c.use}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      {/* Type */}
      <Section tone="white" spacing="compact">
        <SectionHeading index="03" eyebrow="Typography" title="Type scale" size="md" className="mb-10" />
        <div className="space-y-8 divide-y divide-line">
          <p className="text-display-2xl font-display">
            Grow <em className="font-serif font-normal text-forest italic">beyond</em>
          </p>
          <p className="pt-8 text-display-xl font-display">Display XL: Space Grotesk</p>
          <p className="pt-8 text-display-lg font-display">Display LG: headings</p>
          <p className="pt-8 text-display-md font-display">Display MD: sub-headings</p>
          <p className="pt-8 font-serif text-display-md italic text-earth-ink">Playfair italic: accent words only</p>
          <p className="max-w-2xl pt-8 text-lead text-ink/75">
            Lead: Inter at a fluid size for introductions. Body copy is set in Inter with generous line height for
            comfortable reading on every screen.
          </p>
          <div className="pt-8">
            <Eyebrow index="04">Eyebrow label</Eyebrow>
          </div>
        </div>
      </Section>

      {/* Buttons */}
      <Section spacing="compact">
        <SectionHeading index="04" eyebrow="Actions" title="Buttons & links" size="md" className="mb-10" />
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="flex flex-wrap items-center gap-4 rounded-card border border-line bg-white p-8">
            <ButtonLink href="/contact" variant="solid" size="lg">
              Solid
            </ButtonLink>
            <ButtonLink href="/contact" variant="outline" size="lg">
              Outline
            </ButtonLink>
            <Button variant="solid">Form button</Button>
            <Button variant="solid" disabled>
              Disabled
            </Button>
            <TextLink href="/solutions" tone="leaf">
              Text link
            </TextLink>
          </div>
          <div data-tone="dark" className="flex flex-wrap items-center gap-4 rounded-card bg-ink p-8 text-beige">
            <ButtonLink href="/contact" variant="accent" size="lg">
              Accent
            </ButtonLink>
            <ButtonLink href="/contact" variant="ghost" size="lg">
              Ghost
            </ButtonLink>
            <TextLink href="/solutions" tone="lime">
              Text link
            </TextLink>
          </div>
        </div>
      </Section>

      {/* Labels */}
      <Section tone="paper" spacing="compact">
        <SectionHeading index="05" eyebrow="Labels" title="Badges & honesty labels" size="md" className="mb-10" />
        <div className="flex flex-wrap gap-3">
          <Badge>Residential</Badge>
          <Badge>Smart Agriculture</Badge>
          <DemoLabel kind="concept" />
          <DemoLabel kind="sample" />
          <DemoLabel kind="illustrative" />
          <Badge tone="lime">New</Badge>
        </div>
      </Section>

      {/* Dark section + motion */}
      <Section tone="ink" className="overflow-hidden">
        <ContourPattern className="text-sage opacity-[0.08]" />
        <SectionHeading
          index="06"
          eyebrow="Surfaces & motion"
          title={
            <>
              Dark sections carry <em>contour lines</em>, the brand&rsquo;s signature texture.
            </>
          }
          lead="Scroll reveals use a single easing curve and are disabled automatically when reduced motion is requested."
          tone="dark"
          className="mb-14"
        />
        <div className="grid gap-4 md:grid-cols-3">
          {["Fade & rise", "Staggered", "Sequenced"].map((label, i) => (
            <Reveal key={label} delay={i * 120} className="rounded-card border border-line-dark bg-moss/40 p-8">
              <p className="label-caps text-lime">0{i + 1}</p>
              <p className="mt-4 font-display text-xl">{label}</p>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
