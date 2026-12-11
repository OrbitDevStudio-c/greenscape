import { siteConfig } from "@/config/site";
import { faqs } from "@/data/home";

/**
 * Structured data for search engines. Placeholder contact details are left
 * out while the site is a demonstration build, so nothing fictional is published.
 */
export function HomeJsonLd() {
  const { contact } = siteConfig;
  const business: Record<string, unknown> = {
    "@type": "GardenStore",
    "@id": `${siteConfig.url}/#business`,
    name: siteConfig.legalName,
    alternateName: siteConfig.name,
    slogan: siteConfig.tagline,
    description: siteConfig.description,
    url: `${siteConfig.url}/`,
    logo: `${siteConfig.url}/brand/logo.png`,
    image: `${siteConfig.url}/opengraph-image.jpg`,
  };
  if (!siteConfig.isDemo) {
    Object.assign(business, {
      telephone: contact.phoneE164,
      email: contact.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: contact.address.street,
        addressLocality: contact.address.city,
        addressRegion: contact.address.region,
        postalCode: contact.address.postalCode,
        addressCountry: contact.address.country,
      },
    });
  }

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      business,
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: `${siteConfig.url}/`,
        name: siteConfig.name,
        inLanguage: siteConfig.locale,
        publisher: { "@id": `${siteConfig.url}/#business` },
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // Escape "<" so the JSON can never close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
