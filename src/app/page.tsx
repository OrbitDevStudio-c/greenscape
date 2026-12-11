import { siteConfig } from "@/config/site";

/**
 * Phase 1 foundation page. Replaced by the full homepage in Phase 3.
 */
export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 px-6 py-24 text-center">
      <p className="text-sm uppercase tracking-[0.3em] text-[#6B9B54]">Project foundation</p>
      <h1 className="text-4xl font-semibold text-[#153D2B] sm:text-5xl">{siteConfig.name}</h1>
      <p className="max-w-md text-[#092A1C]/80">{siteConfig.tagline}</p>
    </main>
  );
}
