import type { Metadata } from "next";
import { images } from "@/data/images";
import { PageHero } from "@/components/ui/page-hero";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <PageHero
      size="compact"
      eyebrow="Error 404"
      title={
        <>
          This path hasn&rsquo;t been <em>planted</em> yet.
        </>
      }
      lead="The page you are looking for may have moved or no longer exists. Let's get you back on track."
      image={images.cropRowsGolden}
    >
      <ButtonLink href="/" variant="accent" size="lg">
        Back to home
      </ButtonLink>
      <ButtonLink href="/#contact" variant="ghost" size="lg">
        Contact our team
      </ButtonLink>
    </PageHero>
  );
}
