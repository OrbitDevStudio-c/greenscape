import { cacheLife } from "next/cache";

/**
 * Current year for the footer. Cached for a day so the page can still be
 * prerendered while the year stays correct after New Year.
 */
export async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}
