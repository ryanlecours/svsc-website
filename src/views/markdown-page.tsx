import type { Metadata } from "next";
import Image from "next/image";
import { Tag } from "@/components/bits";
import { Markdown } from "@/components/markdown";
import { PageHeader, type Crumb } from "@/components/page-header";
import type { Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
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
  const club = slug === "about" ? getPeople() : null;
  const [before, after] = club ? page.body.split("<!-- meet-the-club -->") : [page.body];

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
        <Markdown locale={locale}>{before}</Markdown>

        {club ? (
          <section id="meet-the-club" aria-labelledby="meet-the-club-heading" lang={locale} className="my-12">
            <div className="prose">
              <h2 id="meet-the-club-heading">{club.title[locale]}</h2>
              <p>{club.intro[locale]}</p>
              {locale === "es" && club.translation === "pending" ? (
                <Tag variant="hatch">{getMessages(locale).common.translationPending}</Tag>
              ) : null}
            </div>
            <ul role="list" className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {club.people.map((person) => (
                <li key={person.name} className="notice">
                  <div className="photo">
                    <Image src={person.photo} alt={person.alt[locale]} width={800} height={533} />
                  </div>
                  <h3 className="mt-4">{person.name}</h3>
                  {person.role ? <p className="mt-1 text-ink-700">{person.role[locale]}</p> : null}
                  <p className="mt-2">{person.bio[locale]}</p>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
        {after ? <Markdown locale={locale}>{after}</Markdown> : null}
      </div>
    </>
  );
}
