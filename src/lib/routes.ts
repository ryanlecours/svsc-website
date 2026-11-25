import { t, type Locale } from "@/i18n/config";
import { getMessages, type Messages } from "@/i18n/messages";
import {
  getHome,
  getPage,
  getParking,
  getProject,
  getTakeAction,
  getUpdate,
  listProjects,
  listUpdates,
} from "@/lib/content/load";

export type SiteRoute = {
  /** The language-neutral path, for example "/gate-13". */
  path: string;
  /** True when the Spanish page has real Spanish text, not an English fallback. */
  translated: boolean;
  /** YYYY-MM-DD, when known. */
  lastModified?: string;
  /** The short title of the page in a language, as shown on its share image. */
  title: (locale: Locale) => string;
};

/**
 * Every page on the site. Used to build the sitemap and the share images.
 * When you add a page, add it here too.
 */
export function allRoutes(): SiteRoute[] {
  // A page whose text comes from a Markdown file in content/pages/.
  const page = (path: string, slug: string): SiteRoute => {
    const doc = getPage(slug, "en");
    return {
      path,
      translated: doc.hasSpanish,
      lastModified: doc.meta.updated,
      title: (locale) => getPage(slug, locale).meta.title,
    };
  };
  // A page whose title is an interface text in src/i18n/messages.ts.
  const ui = (pick: (m: Messages) => string) => (locale: Locale) => pick(getMessages(locale));

  const updates = listUpdates("en");

  return [
    { path: "/", translated: true, title: (locale) => t(locale, getHome().headline) },
    page("/gate-13", "gate-13"),
    {
      path: "/gate-13/take-action",
      translated: true,
      lastModified: getTakeAction().updated,
      title: ui((m) => m.action.title),
    },
    page("/plan-a-visit", "plan-a-visit"),
    {
      path: "/plan-a-visit/where-to-park",
      translated: true,
      lastModified: getParking().updated,
      title: ui((m) => m.parking.title),
    },
    { path: "/projects", translated: true, title: ui((m) => m.projects.title) },
    ...listProjects("en").map((project) => ({
      path: `/projects/${project.slug}`,
      translated: project.hasSpanish,
      lastModified: project.meta.updated,
      title: (locale: Locale) => getProject(project.slug, locale)?.meta.title ?? project.meta.title,
    })),
    { path: "/calendar", translated: true, title: ui((m) => m.calendar.title) },
    { path: "/resources", translated: true, title: ui((m) => m.resources.title) },
    page("/about", "about"),
    { path: "/about/faq", translated: true, title: ui((m) => m.faq.title) },
    page("/get-involved", "get-involved"),
    {
      path: "/updates",
      translated: true,
      lastModified: updates[0]?.meta.date,
      title: ui((m) => m.updates.title),
    },
    ...updates.map((update) => ({
      path: `/updates/${update.slug}`,
      translated: update.hasSpanish,
      lastModified: update.meta.date,
      title: (locale: Locale) => getUpdate(update.slug, locale)?.meta.title ?? update.meta.title,
    })),
    page("/privacy", "privacy"),
    page("/accessibility", "accessibility"),
  ];
}

/**
 * The file name of a page's share image.
 *
 *   shareImageFile("en", "/gate-13")              -> "en-gate-13.png"
 *   shareImageFile("es", "/plan-a-visit/where-to-park") -> "es-plan-a-visit--where-to-park.png"
 */
export function shareImageFile(locale: Locale, path: string): string {
  const clean = path.replace(/^\/+|\/+$/g, "");
  return `${locale}-${clean ? clean.replaceAll("/", "--") : "home"}.png`;
}
