import { Inter, Playfair_Display, Space_Grotesk } from "next/font/google";

/**
 * Brand typefaces, self-hosted at build time by next/font (no requests to
 * Google from the browser, no layout shift).
 *
 *  - Space Grotesk: display headings (technology / precision)
 *  - Inter:         body copy (readability)
 *  - Playfair:      italic accent words only (landscape / editorial warmth)
 */
export const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
  variable: "--font-space-grotesk",
});

export const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  style: ["italic"],
  weight: ["400"],
  variable: "--font-playfair",
});

export const fontVariables = `${inter.variable} ${spaceGrotesk.variable} ${playfair.variable}`;
