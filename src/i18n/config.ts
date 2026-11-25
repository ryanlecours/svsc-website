export const locales = ["en", "es"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const localeNames: Record<Locale, string> = {
  en: "English",
  es: "Español",
};

/** BCP 47 tags used for date formatting and Open Graph. */
export const localeTags: Record<Locale, string> = {
  en: "en-US",
  es: "es-US",
};

/**
 * Turn a site path into the path for a language.
 * English lives at the root, Spanish under /es/.
 *
 *   localePath("en", "/gate-13") -> "/gate-13/"
 *   localePath("es", "/gate-13") -> "/es/gate-13/"
 */
export function localePath(locale: Locale, path: string): string {
  const withLead = path.startsWith("/") ? path : `/${path}`;
  const [pathname, hash = ""] = withLead.split("#");
  const withSlash = pathname.endsWith("/") ? pathname : `${pathname}/`;
  const localized = locale === "en" ? withSlash : `/es${withSlash}`;
  return hash ? `${localized}#${hash}` : localized;
}

/** Split a browser pathname into its language and the language-neutral path. */
export function splitLocale(pathname: string): { locale: Locale; path: string } {
  if (pathname === "/es" || pathname.startsWith("/es/")) {
    return { locale: "es", path: pathname.slice(3) || "/" };
  }
  return { locale: "en", path: pathname || "/" };
}

/** A short text that exists in English and, usually, in Spanish. */
export type Localized = { en: string; es?: string };

/**
 * Pick the text for a language. When Spanish is missing we fall back to
 * English and say so, so the caller can mark it with lang="en".
 */
export function tr(
  locale: Locale,
  value: Localized,
): { text: string; lang: Locale; fallback: boolean } {
  if (locale === "es") {
    if (value.es) return { text: value.es, lang: "es", fallback: false };
    return { text: value.en, lang: "en", fallback: true };
  }
  return { text: value.en, lang: "en", fallback: false };
}

/** Shorthand when only the string is needed. */
export function t(locale: Locale, value: Localized): string {
  return tr(locale, value).text;
}
