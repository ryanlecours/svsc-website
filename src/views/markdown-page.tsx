import type { Metadata } from "next";
import { Markdown } from "@/components/markdown";
import { PageHeader, type Crumb } from "@/components/page-header";
import { t, type Locale } from "@/i18n/config";
import { getPage, getPeople } from "@/lib/content/load";
import { pageMetadata } from "@/lib/seo";

/**
 * Pages that are simply a title and a Markdown file from content/pages/.
 * To add one: add the file, add a line here, and add its two route files.
 */
const pages = {
  "plan-a-visit": { path: "/plan-a-visit" },
  about: { path: "/about" },
  "get-involved": { path: "/get-involved" },
  privacy: { path: "/privacy" },
  accessibility: { path: "/accessibility" },
} satisfies Record<string, { path: string; crumbs?: Crumb[] }>;

export type MarkdownPageSlug = keyof typeof pages;

export function markdownPageMetadata(locale: Locale, slug: MarkdownPageSlug): Metadata {
  const page = getPage(slug, locale);
  return pageMetadata({
    locale,
    path: pages[slug].path,
    title: page.meta.seoTitle ?? page.meta.title,
    description: page.meta.description,
    translated: page.hasSpanish,
  });
}

export function MarkdownPageView({ locale, slug }: { locale: Locale; slug: MarkdownPageSlug }) {
  const page = getPage(slug, locale);
  const people = slug === "about" ? getPeople().people : [];

  return (
    <>
      <PageHeader
        locale={locale}
        title={page.meta.title}
        lead={page.meta.lead}
        updated={page.meta.updated}
        translationPending={page.meta.translation === "pending"}
        fallback={page.fallback}
      />
      <div className="wrap pb-24" lang={page.fallback ? "en" : undefined}>
        <Markdown locale={locale}>{page.body}</Markdown>

        {people.length ? (
          <ul className="rows mt-12 max-w-[46rem]">
            {people.map((person) => (
              <li key={person.name}>
                <h3 className="text-[1.3rem] leading-tight font-extrabold">{person.name}</h3>
                <p className="text-ink-700">{t(locale, person.role)}</p>
                <p className="mt-2">{t(locale, person.bio)}</p>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </>
  );
}
