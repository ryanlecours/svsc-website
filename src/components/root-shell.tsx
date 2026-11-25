import type { ReactNode } from "react";
import type { Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { getSite } from "@/lib/content/load";
import { fontClasses } from "@/lib/fonts";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

/**
 * The frame around every page in one language: the <html> element with the
 * right language, the skip link, the header, the page itself and the footer.
 */
export function RootShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  const m = getMessages(locale);
  const site = getSite();

  return (
    <html lang={locale} className={fontClasses}>
      <body>
        <a href="#main" className="skip-link">
          {m.skip}
        </a>
        {site.draft ? (
          <p className="draft-banner">
            <span className="wrap block py-2">{m.draftBanner}</span>
          </p>
        ) : null}
        <SiteHeader locale={locale} />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter locale={locale} />
      </body>
    </html>
  );
}
