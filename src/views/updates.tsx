import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DateLeaf, JsonLd } from "@/components/bits";
import { Markdown } from "@/components/markdown";
import { PageHeader } from "@/components/page-header";
import { localePath, type Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { getSite, getUpdate, listUpdates } from "@/lib/content/load";
import { formatDate } from "@/lib/dates";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export function updatesIndexMetadata(locale: Locale): Metadata {
  const m = getMessages(locale);
  return pageMetadata({
    locale,
    path: "/updates",
    title: m.updates.seoTitle,
    description: m.updates.description,
  });
}

export function UpdatesIndexView({ locale }: { locale: Locale }) {
  const m = getMessages(locale);
  const updates = listUpdates(locale);
  const feed = locale === "es" ? "/es/feed.xml" : "/feed.xml";

  return (
    <>
      <PageHeader locale={locale} title={m.updates.title} lead={m.updates.lead} />
      <div className="wrap pb-24">
        {updates.length ? (
          <ul className="rows max-w-[46rem]">
            {updates.map((update) => (
              <li key={update.slug} lang={update.fallback ? "en" : undefined}>
                <p className="text-[0.98rem] text-ink-700">
                  <time dateTime={update.meta.date}>{formatDate(update.meta.date, locale)}</time>
                </p>
                <h2 className="mt-1 text-[clamp(1.4rem,1.25rem+0.6vw,1.7rem)] leading-tight font-extrabold tracking-[-0.01em]">
                  <Link
                    href={localePath(locale, `/updates/${update.slug}`)}
                    className="text-forest-900 underline decoration-2 underline-offset-4 hover:text-cedar-800"
                  >
                    {update.meta.title}
                  </Link>
                </h2>
                <p className="mt-2 text-ink-700">{update.meta.summary}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-ink-700">{m.updates.none}</p>
        )}
        <p className="mt-8">
          <a href={feed} className="more">
            {m.updates.rss}
          </a>
        </p>
      </div>
    </>
  );
}

export function updateParams(): { slug: string }[] {
  return listUpdates("en").map((update) => ({ slug: update.slug }));
}

export function updateMetadata(locale: Locale, slug: string): Metadata {
  const update = getUpdate(slug, locale);
  if (!update) return {};
  return pageMetadata({
    locale,
    path: `/updates/${slug}`,
    title: update.meta.title,
    description: update.meta.summary,
    translated: update.hasSpanish,
    type: "article",
    publishedTime: update.meta.date,
  });
}

export function UpdateView({ locale, slug }: { locale: Locale; slug: string }) {
  const m = getMessages(locale);
  const site = getSite();
  const update = getUpdate(slug, locale);
  if (!update) notFound();
  const { meta } = update;

  return (
    <>
      <PageHeader
        locale={locale}
        crumbs={[{ label: m.updates.title, href: "/updates" }]}
        title={meta.title}
        lead={meta.summary}
        updated={meta.date}
        // A Spanish update counts as waiting for review until someone marks it
        // `translation: reviewed`. The editor at /admin does not fill this in.
        translationPending={update.lang === "es" && meta.translation !== "reviewed"}
        fallback={update.fallback}
      />

      <article className="wrap pb-24" lang={update.fallback ? "en" : undefined}>
        <Markdown locale={locale}>{update.body}</Markdown>

        {meta.nextDecision ? (
          <section
            aria-labelledby="next"
            className="mt-12 max-w-[46rem] border-t-[3px] border-dashed border-cream-300 pt-7"
          >
            <h2 id="next" className="text-[1.4rem] font-extrabold" lang={locale}>
              {m.updates.next}
            </h2>
            <div className="mt-4 flex items-start gap-4">
              {meta.nextDecision.date ? (
                <DateLeaf date={meta.nextDecision.date} locale={locale} />
              ) : null}
              <p className="leading-snug">
                {meta.nextDecision.date ? (
                  <time dateTime={meta.nextDecision.date} className="font-display block font-bold">
                    {formatDate(meta.nextDecision.date, locale)}
                  </time>
                ) : null}
                <span className="mt-1 block">{meta.nextDecision.text}</span>
              </p>
            </div>
          </section>
        ) : null}

        {meta.sources?.length ? (
          <section aria-labelledby="sources" className="mt-12 max-w-[46rem]">
            <h2 id="sources" className="text-[1.4rem] font-extrabold" lang={locale}>
              {m.common.sources}
            </h2>
            <ul className="mt-3 grid gap-2">
              {meta.sources.map((source) => (
                <li key={source.url}>
                  <a
                    href={source.url}
                    className="font-semibold text-forest-800 underline decoration-2 underline-offset-4 hover:text-cedar-800"
                  >
                    {source.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <p className="mt-12" lang={locale}>
          <Link href={localePath(locale, "/updates")} className="more">
            {m.updates.back}
          </Link>
        </p>
      </article>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: meta.title,
          description: meta.summary,
          datePublished: meta.date,
          dateModified: meta.date,
          inLanguage: update.lang,
          mainEntityOfPage: absoluteUrl(localePath(locale, `/updates/${slug}`)),
          author: { "@type": "Organization", name: site.name },
          publisher: { "@type": "Organization", name: site.name },
        }}
      />
    </>
  );
}
