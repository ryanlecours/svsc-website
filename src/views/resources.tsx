import type { Metadata } from "next";
import Link from "next/link";
import { PlankLink } from "@/components/bits";
import { PageHeader } from "@/components/page-header";
import { localePath, t, type Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { getResources } from "@/lib/content/load";
import { pageMetadata } from "@/lib/seo";

export function resourcesMetadata(locale: Locale): Metadata {
  const m = getMessages(locale);
  return pageMetadata({
    locale,
    path: "/resources",
    title: m.resources.seoTitle,
    description: m.resources.description,
  });
}

export function ResourcesView({ locale }: { locale: Locale }) {
  const m = getMessages(locale);
  const resources = getResources();
  const link =
    "font-semibold text-forest-800 underline decoration-2 underline-offset-4 hover:text-cedar-800";
  // A path on this site gets the visitor's language; anything else is left alone.
  const resolve = (href: string) => (href.startsWith("/") ? localePath(locale, href) : href);

  return (
    <>
      <PageHeader locale={locale} title={m.resources.title} lead={m.resources.lead} />

      <div className="wrap pb-24">
        <section aria-labelledby="finder" className="finder max-w-[46rem]">
          <h2 id="finder" className="section-title">
            {m.resources.finderTitle}
          </h2>
          <ul className="rows mt-6 [&>li]:py-0">
            {resources.finder.map((entry) => (
              <li key={entry.id}>
                <details>
                  <summary>{t(locale, entry.question)}</summary>
                  <div className="pb-7">
                    <p>{t(locale, entry.answer)}</p>
                    {/* The first link is "the right door", so it gets a plank. */}
                    <p className="mt-5">
                      <PlankLink href={resolve(entry.links[0].href)} solo>
                        {t(locale, entry.links[0].label)}
                      </PlankLink>
                    </p>
                    {entry.links.length > 1 ? (
                      <ul className="mt-5 grid gap-2">
                        {entry.links.slice(1).map((item) => (
                          <li key={item.href}>
                            {item.href.startsWith("/") ? (
                              <Link href={resolve(item.href)} className={link}>
                                {t(locale, item.label)}
                              </Link>
                            ) : (
                              <a href={item.href} className={link}>
                                {t(locale, item.label)}
                              </a>
                            )}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </details>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-ink-700">{m.resources.note}</p>
        </section>

        <section aria-labelledby="orgs" className="mt-16 max-w-[52rem]">
          <h2 id="orgs" className="section-title">
            {m.resources.orgsTitle}
          </h2>
          {resources.groups.map((group) => (
            <div key={group.id} className="mt-9">
              <h3 className="text-[1.3rem] font-bold text-ink-700">{t(locale, group.title)}</h3>
              <ul className="rows mt-3">
                {group.items.map((item) => (
                  <li key={item.url + item.name} className="py-5">
                    <p className="font-display text-[1.25rem] leading-snug font-extrabold">
                      <a href={item.url} className={link} lang="en">
                        {item.name}
                      </a>
                    </p>
                    <p className="mt-1.5 max-w-[42rem]">{t(locale, item.handles)}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      </div>
    </>
  );
}
