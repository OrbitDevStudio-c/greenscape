import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { finalCta } from "@/data/home";
import { HomeHero } from "@/components/home/hero";
import { PlantTicker } from "@/components/home/plant-ticker";
import { HomeIntro } from "@/components/home/intro";
import { HomeNursery } from "@/components/home/nursery";
import { HomeServices } from "@/components/home/services-section";
import { HomeProjects } from "@/components/home/projects-section";
import { HomeWhyUs } from "@/components/home/why-us";
import { HomeInnovation } from "@/components/home/innovation";
import { HomeProcess } from "@/components/home/process-section";
import { HomeSustainability } from "@/components/home/sustainability";
import { HomeFacts } from "@/components/home/facts";
import { HomeTestimonials } from "@/components/home/testimonials-section";
import { HomeInsights } from "@/components/home/insights";
import { CtaBanner } from "@/components/sections/cta-banner";

export const metadata: Metadata = {
  title: { absolute: `${siteConfig.name}: Plant Nursery, Landscape Design & Green Solutions` },
  description: siteConfig.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <PlantTicker />
      <HomeIntro />
      <HomeNursery />
      <HomeServices />
      <HomeProjects />
      <HomeWhyUs />
      <HomeInnovation />
      <HomeProcess />
      <HomeSustainability />
      <HomeFacts />
      <HomeTestimonials />
      <HomeInsights />
      <CtaBanner
        title={finalCta.title}
        lead={finalCta.lead}
        image={finalCta.image}
        secondary={{ label: "Explore the nursery", href: "#nursery" }}
      />
    </>
  );
}
