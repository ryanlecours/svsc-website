/**
 * Search and sharing settings for a page: its title, description, canonical
 * address, and the link between its English and Spanish versions.
 */
import type { Metadata } from "next";
import { localePath, type Locale } from "@/i18n/config";
import { getSite } from "@/lib/content/load";
import { shareImageFile } from "@/lib/routes";
import { absoluteUrl, siteUrl } from "@/lib/site";

type PageSeo = {
  locale: Locale;
  /** The language-neutral path, for example "/gate-13". */
  path: string;
  title: string;
  description: string;
  /**
   * False when the Spanish page only shows English text. Such a page is kept
   * out of search results and is not offered as the Spanish version.
   */
  translated?: boolean;
  /** "article" for dated updates. */
  type?: "website" | "article";
  publishedTime?: string;
  /** Use the title exactly as given, without adding "| SVSC". */
  absoluteTitle?: boolean;
};

export function pageMetadata({
  locale,
  path,
  title,
  description,
  translated = true,
  type = "website",
  publishedTime,
  absoluteTitle = false,
}: PageSeo): Metadata {
  const site = getSite();
  const url = absoluteUrl(localePath(locale, path));
  const english = absoluteUrl(localePath("en", path));
  const spanish = absoluteUrl(localePath("es", path));

  // A Spanish page that is really English text should not compete with the
  // English page, so it points at the English page as the original.
  const isFallback = locale === "es" && !translated;

  const languages: Record<string, string> = { en: english, "x-default": english };
  if (translated) languages.es = spanish;

  const hidden = site.draft || isFallback;

  // The picture shown when this page's link is shared (see src/app/og/).
  const image = {
    url: absoluteUrl(`/og/${shareImageFile(locale, path)}`),
    width: 1200,
    height: 630,
    alt: title,
  };

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: isFallback ? english : url,
      languages,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: site.name,
      locale: locale === "es" ? "es_US" : "en_US",
      type,
      images: [image],
      ...(type === "article" && publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image.url],
    },
    ...(hidden ? { robots: { index: false, follow: !site.draft } } : {}),
  };
}

/** Settings shared by every page in one language. */
export function rootMetadata(locale: Locale): Metadata {
  const site = getSite();
  return {
    metadataBase: new URL(siteUrl()),
    title: {
      default: `${site.name} (${site.shortName})`,
      template: `%s | ${site.shortName}`,
    },
    description: locale === "es" ? (site.description.es ?? site.description.en) : site.description.en,
    applicationName: site.name,
    formatDetection: { telephone: false },
    ...(site.draft ? { robots: { index: false, follow: false } } : {}),
  };
}
