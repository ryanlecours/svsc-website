import Link from "next/link";
import { localePath, type Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { getSite } from "@/lib/content/load";
import { navItems } from "@/lib/site";
import { LanguageSwitch, NavMenu } from "./header-nav";

export function SiteHeader({ locale }: { locale: Locale }) {
  const m = getMessages(locale);
  const site = getSite();

  const items = navItems.map((item) => ({
    href: item.href,
    label: m.nav[item.key],
  }));

  return (
    <header className="site-header">
      <div className="beam" aria-hidden="true" />
      <div className="wrap flex justify-end pt-2">
        <LanguageSwitch locale={locale} label={m.lang.label} />
      </div>
      <div className="wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-3 pb-4 pt-1">
        <Link
          href={localePath(locale, "/")}
          className="flex items-center gap-3 text-ink-900 no-underline"
        >
          {/* TODO(SVSC): replace this plate with the real logo file. */}
          <span className="wordmark-plate" aria-hidden="true">
            {site.shortName}
          </span>
          <span className="font-display text-[1.12rem] leading-[1.08] font-extrabold tracking-[-0.01em] sm:text-[1.22rem]">
            Sudden Valley
            <br />
            Safe Cycling
          </span>
        </Link>
        <NavMenu
          locale={locale}
          items={items}
          cta={{ href: "/get-involved", label: m.nav.involved }}
          strings={{ label: m.nav.label, open: m.nav.open, close: m.nav.close }}
        />
      </div>
    </header>
  );
}
