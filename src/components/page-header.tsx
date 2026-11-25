import Link from "next/link";
import type { ReactNode } from "react";
import { localePath, type Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { formatDate } from "@/lib/dates";
import { absoluteUrl } from "@/lib/site";
import { JsonLd, Tag } from "./bits";

export type Crumb = { label: string; href: string };

/**
 * The top of a reading page: where you are, the title, a short lead, and
 * when the page was last updated.
 */
export function PageHeader({
  locale,
  crumbs = [],
  title,
  lead,
  updated,
  translationPending = false,
  fallback = false,
  children,
}: {
  locale: Locale;
  /** The pages above this one, not counting Home. */
  crumbs?: Crumb[];
  title: string;
  lead?: ReactNode;
  updated?: string;
  translationPending?: boolean;
  /** True when a Spanish page is showing English text. */
  fallback?: boolean;
  children?: ReactNode;
}) {
  const m = getMessages(locale);
  const trail: Crumb[] = [{ label: m.nav.home, href: "/" }, ...crumbs];
  const contentLang = fallback ? "en" : undefined;

  return (
    <div className="wrap pt-8 pb-10 sm:pt-12">
      <nav aria-label={m.common.breadcrumb}>
        <ol className="font-display flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.98rem] font-semibold">
          {trail.map((crumb) => (
            <li key={crumb.href} className="flex items-center gap-2">
              <Link
                href={localePath(locale, crumb.href)}
                className="text-forest-800 underline decoration-2 underline-offset-4 hover:text-cedar-800"
              >
                {crumb.label}
              </Link>
              <span aria-hidden="true" className="text-cedar-700">
                &rsaquo;
              </span>
            </li>
          ))}
          <li aria-current="page" className="text-ink-700" lang={contentLang}>
            {title}
          </li>
        </ol>
      </nav>

      <h1 className="page-title mt-5 max-w-[20ch]" lang={contentLang}>
        {title}
      </h1>

      {lead ? (
        <p className="lead mt-5" lang={contentLang}>
          {lead}
        </p>
      ) : null}

      {fallback ? (
        <p className="mt-5 max-w-[44rem] border-2 border-dashed border-cedar-700 px-4 py-3 text-[1rem] leading-normal">
          {m.common.notTranslated}
        </p>
      ) : null}

      {updated || translationPending ? (
        <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.98rem] text-ink-700">
          {updated ? (
            <span>
              {m.common.updated}: <time dateTime={updated}>{formatDate(updated, locale)}</time>
            </span>
          ) : null}
          {translationPending ? <Tag variant="hatch">{m.common.translationPending}</Tag> : null}
        </p>
      ) : null}

      {children}

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            ...trail.map((crumb, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: crumb.label,
              item: absoluteUrl(localePath(locale, crumb.href)),
            })),
            { "@type": "ListItem", position: trail.length + 1, name: title },
          ],
        }}
      />
    </div>
  );
}
