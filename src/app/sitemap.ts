import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

/** One-page site: a single canonical URL. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${siteConfig.url}/`, changeFrequency: "monthly", priority: 1 }];
}
