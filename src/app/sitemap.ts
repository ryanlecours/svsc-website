import type { MetadataRoute } from "next";
import { localePath } from "@/i18n/config";
import { allRoutes } from "@/lib/routes";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

/**
 * The list of pages search engines should know about, with the English and
 * Spanish versions of each page linked to each other.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return allRoutes().flatMap((route) => {
    const english = absoluteUrl(localePath("en", route.path));
    const spanish = absoluteUrl(localePath("es", route.path));
    const languages: Record<string, string> = { en: english };
    if (route.translated) languages.es = spanish;

    const shared = {
      ...(route.lastModified ? { lastModified: route.lastModified } : {}),
      alternates: { languages },
    };

    return [
      { url: english, ...shared },
      // A Spanish page that only shows English text is left out.
      ...(route.translated ? [{ url: spanish, ...shared }] : []),
    ];
  });
}
