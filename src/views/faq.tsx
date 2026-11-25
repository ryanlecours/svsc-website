import type { Metadata } from "next";
import { JsonLd } from "@/components/bits";
import { PageHeader } from "@/components/page-header";
import { t, type Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { getFaq, getGlossary, getSite } from "@/lib/content/load";
import { pageMetadata } from "@/lib/seo";

export function faqMetadata(locale: Locale): Metadata {
  const m = getMessages(locale);
  return pageMetadata({
    locale,
    path: "/about/faq",
    title: m.faq.seoTitle,
    description: m.faq.description,
  });
}

export function FaqView({ locale }: { locale: Locale }) {
  const m = getMessages(locale);
  const site = getSite();
  const faq = getFaq();
  const glossary = getGlossary();

  return (
    <>
      <PageHeader
        locale={locale}
        crumbs={[{ label: m.nav.about, href: "/about" }]}
        title={m.faq.title}
        translationPending={locale === "es"}
      />

      <div className="wrap pb-24">
        <ul className="rows max-w-[46rem]">
          {faq.items.map((item) => (
            <li key={item.id} id={item.id}>
              <h2 className="text-[clamp(1.4rem,1.25rem+0.6vw,1.7rem)] leading-tight font-extrabold tracking-[-0.01em]">
                {t(locale, item.question)}
              </h2>
              <p className="mt-3">{t(locale, item.answer)}</p>
            </li>
          ))}
        </ul>

        <p className="mt-8">
          {m.faq.more}{" "}
          <a
            href={`mailto:${site.contactEmail}`}
            className="font-semibold text-forest-800 underline decoration-2 underline-offset-4 hover:text-cedar-800"
          >
            {m.faq.ask}
          </a>
        </p>

        <section aria-labelledby="glossary" className="mt-16 max-w-[46rem]">
          <h2 id="glossary" className="section-title">
            {m.faq.glossaryTitle}
          </h2>
          <dl className="mt-6">
            {glossary.terms.map((entry) => (
              <div
                key={entry.term}
                className="grid gap-x-8 gap-y-1 border-t-[3px] border-dashed border-cream-300 py-4 last:border-b-[3px] sm:grid-cols-[8rem_minmax(0,1fr)]"
              >
                <dt className="font-display text-[1.2rem] font-extrabold" lang="en">
                  {entry.term}
                </dt>
                <dd>{t(locale, entry.definition)}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faq.items.map((item) => ({
            "@type": "Question",
            name: t(locale, item.question),
            acceptedAnswer: { "@type": "Answer", text: t(locale, item.answer) },
          })),
        }}
      />
    </>
  );
}
