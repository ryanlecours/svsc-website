import { getPage, listProjects, listUpdates, getParking, getTakeAction } from "@/lib/content/load";

export type SiteRoute = {
  /** The language-neutral path, for example "/gate-13". */
  path: string;
  /** True when the Spanish page has real Spanish text, not an English fallback. */
  translated: boolean;
  /** YYYY-MM-DD, when known. */
  lastModified?: string;
};

/** Every page on the site. Used to build the sitemap. */
export function allRoutes(): SiteRoute[] {
  const page = (path: string, slug: string): SiteRoute => {
    const doc = getPage(slug, "en");
    return { path, translated: doc.hasSpanish, lastModified: doc.meta.updated };
  };
  const updates = listUpdates("en");

  return [
    { path: "/", translated: true },
    page("/gate-13", "gate-13"),
    { path: "/gate-13/take-action", translated: true, lastModified: getTakeAction().updated },
    page("/plan-a-visit", "plan-a-visit"),
    {
      path: "/plan-a-visit/where-to-park",
      translated: true,
      lastModified: getParking().updated,
    },
    { path: "/projects", translated: true },
    ...listProjects("en").map((project) => ({
      path: `/projects/${project.slug}`,
      translated: project.hasSpanish,
      lastModified: project.meta.updated,
    })),
    { path: "/calendar", translated: true },
    { path: "/resources", translated: true },
    page("/about", "about"),
    { path: "/about/faq", translated: true },
    page("/get-involved", "get-involved"),
    { path: "/updates", translated: true, lastModified: updates[0]?.meta.date },
    ...updates.map((update) => ({
      path: `/updates/${update.slug}`,
      translated: update.hasSpanish,
      lastModified: update.meta.date,
    })),
    page("/privacy", "privacy"),
    page("/accessibility", "accessibility"),
  ];
}
