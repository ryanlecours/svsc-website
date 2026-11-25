import { Atkinson_Hyperlegible_Next, Overpass } from "next/font/google";

/**
 * Both fonts are downloaded once at build time and served from this site.
 * No visitor's browser ever contacts Google.
 *
 * Overpass is drawn from US highway signage, which suits a site about roads
 * and trailheads. Atkinson Hyperlegible was designed with the Braille
 * Institute so that letters are hard to confuse for low-vision readers.
 */
export const display = Overpass({
  subsets: ["latin", "latin-ext"],
  variable: "--font-overpass",
  display: "swap",
});

export const body = Atkinson_Hyperlegible_Next({
  subsets: ["latin", "latin-ext"],
  variable: "--font-atkinson",
  display: "swap",
  // Next.js has no size-matching data for this font yet, so skip that step.
  adjustFontFallback: false,
});

export const fontClasses = `${display.variable} ${body.variable}`;
