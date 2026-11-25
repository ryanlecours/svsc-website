import { getSite } from "@/lib/content/load";

/** The public address of the site, with no trailing slash. */
export function siteUrl(): string {
  return (process.env.SITE_URL ?? getSite().url).replace(/\/$/, "");
}

/** "/gate-13/" -> "https://example.org/gate-13/" */
export function absoluteUrl(path: string): string {
  return `${siteUrl()}${path.startsWith("/") ? path : `/${path}`}`;
}

/** The main menu, in order. Labels come from src/i18n/messages.ts (nav.*). */
export const navItems = [
  { key: "projects", href: "/projects" },
  { key: "gate13", href: "/gate-13" },
  { key: "plan", href: "/plan-a-visit" },
  { key: "calendar", href: "/calendar" },
  { key: "resources", href: "/resources" },
  { key: "about", href: "/about" },
] as const;

export type NavKey = (typeof navItems)[number]["key"];
