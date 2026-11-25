import type { Metadata } from "next";
import Link from "next/link";
import { DateLeaf, PlankLink, SpeedSign, Tag } from "@/components/bits";
import { InlineMarkdown, Markdown } from "@/components/markdown";
import { PageHeader } from "@/components/page-header";
import { localePath, type Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { getPage, listUpdates } from "@/lib/content/load";
import { formatDate } from "@/lib/dates";
import { pageMetadata } from "@/lib/seo";

export function gate13Metadata(locale: Locale): Metadata {
  const page = getPage("gate-13", locale);
  return pageMetadata({
    locale,
    path: "/gate-13",
    title: page.meta.seoTitle ?? page.meta.title,
    description: page.meta.description,
    translated: page.hasSpanish,
  });
}

export function Gate13View({ locale }: { locale: Locale }) {
  const m = getMessages(locale);
  const href = (path: string) => localePath(locale, path);

  // Two separate files on purpose: one holds what was decided or reported,
  // the other holds SVSC's own view. They are never mixed on the page.
  const facts = getPage("gate-13", locale);
  const position = getPage("gate-13-position", locale);

  const updates = listUpdates(locale);
  const next = updates.find((update) => update.meta.nextDecision)?.meta.nextDecision;

  return (
    <>
      <PageHeader
        locale={locale}
        title={facts.meta.title}
        lead={facts.meta.lead}
        updated={facts.meta.updated}
        translationPending={facts.meta.translation === "pending"}
        fallback={facts.fallback}
      />

      <div className="wrap pb-24">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1fr)_19rem]">
          <div className="min-w-0" lang={facts.fallback ? "en" : undefined}>
            {facts.meta.inShort ? (
              <section
                aria-labelledby="in-short"
                className="max-w-[44rem] border-2 border-ink-900 bg-sign-yellow px-6 py-5 shadow-[0_4px_0_var(--color-ink-900)]"
              >
                <h2 id="in-short" className="text-[1.3rem] leading-tight font-extrabold">
                  {m.gate13.inShort}
                </h2>
                <ul className="mt-3 grid gap-2">
                  {facts.meta.inShort.map((line) => (
                    <li key={line} className="flex gap-3">
                      <span className="blaze mt-[0.4rem] bg-ink-900" aria-hidden="true" />
                      <span className="[&_a]:font-semibold [&_a]:underline [&_a]:decoration-2 [&_a]:underline-offset-4">
                        <InlineMarkdown locale={locale}>{line}</InlineMarkdown>
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            <Markdown locale={locale} className="mt-12">
              {facts.body}
            </Markdown>
          </div>

          <aside aria-labelledby="do-now" className="lg:sticky lg:top-6 lg:self-start">
            <h2 id="do-now" className="text-[1.4rem] leading-tight font-extrabold">
              {m.gate13.doNow}
            </h2>
            <p className="mt-3 text-ink-700">{m.gate13.doNowText}</p>
            <ul className="mt-5 grid gap-4">
              <li>
                <PlankLink href={href("/plan-a-visit/where-to-park")} solo>
                  {m.gate13.parkCta}
                </PlankLink>
              </li>
              <li>
                <PlankLink href={href("/gate-13/take-action")} solo>
                  {m.gate13.actCta}
                </PlankLink>
              </li>
            </ul>

            {next?.date ? (
              <div className="mt-9 border-t-[3px] border-dashed border-cream-300 pt-6">
                <h3 className="text-[1.15rem] font-bold">{m.gate13.nextDecision}</h3>
                <div className="mt-3 flex items-start gap-4">
                  <DateLeaf date={next.date} locale={locale} />
                  <p className="leading-snug">
                    <time dateTime={next.date} className="font-display block font-bold">
                      {formatDate(next.date, locale)}
                    </time>
                    <span className="mt-1 block text-ink-700">{next.text}</span>
                  </p>
                </div>
              </div>
            ) : null}
          </aside>
        </div>

        {/* A green sign: this is SVSC speaking, not a report of what was decided. */}
        <section
          aria-labelledby="position"
          className="signboard mt-16 lg:mt-20"
          lang={position.fallback ? "en" : undefined}
        >
          <div className="grid grid-cols-[minmax(0,1fr)] gap-x-14 gap-y-10 md:grid-cols-[minmax(0,1fr)_auto]">
            <div className="min-w-0">
              <h2
                id="position"
                className="text-[clamp(1.9rem,1.4rem+2vw,2.8rem)] leading-[1.05] font-extrabold tracking-[-0.015em]"
              >
                {position.meta.title}
              </h2>
              <p className="mt-3 max-w-[40rem] text-cream-50/90" lang={locale}>
                {m.gate13.positionNote}
              </p>
              <Markdown locale={locale} className="mt-7">
                {position.body}
              </Markdown>
            </div>
            <figure className="relative mt-3 w-36 justify-self-start md:w-44 md:justify-self-end">
              <SpeedSign
                alt={m.gate13.signAlt}
                className="w-full drop-shadow-[0_6px_0_rgb(20_41_28/0.9)]"
              />
              {/* A sticker on the sign itself, so nobody takes it for today's limit. */}
              <span className="absolute -top-4 -left-3 -rotate-6" lang={locale}>
                <Tag variant="hatch">{m.gate13.proposed}</Tag>
              </span>
              <figcaption className="mt-4 text-[0.98rem] leading-snug text-cream-50/90" lang={locale}>
                {m.gate13.signCaption}
              </figcaption>
            </figure>
          </div>
        </section>

        <section aria-labelledby="follow" className="mt-16 max-w-[46rem] lg:mt-20">
          <h2 id="follow" className="section-title">
            {m.gate13.follow}
          </h2>
          {updates.length ? (
            <ul className="rows mt-6">
              {updates.map((update) => (
                <li key={update.slug} lang={update.fallback ? "en" : undefined}>
                  <p className="text-[0.98rem] text-ink-700">
                    <time dateTime={update.meta.date}>{formatDate(update.meta.date, locale)}</time>
                  </p>
                  <h3 className="mt-1 text-[1.3rem] leading-snug font-extrabold">
                    <Link
                      href={href(`/updates/${update.slug}`)}
                      className="text-forest-900 underline decoration-2 underline-offset-4 hover:text-cedar-800"
                    >
                      {update.meta.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-ink-700">{update.meta.summary}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-ink-700">{m.gate13.noUpdates}</p>
          )}
        </section>
      </div>
    </>
  );
}
