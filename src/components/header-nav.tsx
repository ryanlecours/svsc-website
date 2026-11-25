"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useId, useState } from "react";
import { localeNames, localePath, locales, splitLocale, type Locale } from "@/i18n/config";

function trimSlash(path: string): string {
  return path.length > 1 && path.endsWith("/") ? path.slice(0, -1) : path;
}

/** English | Español. The other language opens the same page, not the homepage. */
export function LanguageSwitch({ locale, label }: { locale: Locale; label: string }) {
  const { path } = splitLocale(usePathname() ?? "/");

  return (
    <div
      role="group"
      aria-label={label}
      className="font-display flex items-center gap-2 text-[0.98rem] font-semibold"
    >
      {locales.map((code, index) => (
        <span key={code} className="flex items-center gap-2">
          {index > 0 ? (
            <span aria-hidden="true" className="text-ink-500">
              /
            </span>
          ) : null}
          {code === locale ? (
            <span aria-current="true" lang={code} className="text-ink-900">
              {localeNames[code]}
            </span>
          ) : (
            // A plain link on purpose: each language has its own <html lang>,
            // so switching language loads a fresh page.
            <a
              href={localePath(code, path)}
              lang={code}
              hrefLang={code}
              className="inline-flex min-h-[2.75rem] items-center text-forest-800 underline decoration-2 underline-offset-4 hover:text-cedar-800"
            >
              {localeNames[code]}
            </a>
          )}
        </span>
      ))}
    </div>
  );
}

type NavItem = { href: string; label: string };

export function NavMenu({
  locale,
  items,
  cta,
  strings,
}: {
  locale: Locale;
  items: NavItem[];
  cta: NavItem;
  strings: { label: string; open: string; close: string };
}) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const current = trimSlash(splitLocale(usePathname() ?? "/").path);

  const isCurrent = (href: string) => current === href || current.startsWith(`${href}/`);
  const close = () => setOpen(false);

  const links = (
    <>
      {items.map((item) => (
        <li key={item.href}>
          <Link
            href={localePath(locale, item.href)}
            className="nav-link"
            aria-current={isCurrent(item.href) ? "page" : undefined}
            onClick={close}
          >
            {item.label}
          </Link>
        </li>
      ))}
      <li>
        <Link
          href={localePath(locale, cta.href)}
          className="btn btn--green"
          aria-current={isCurrent(cta.href) ? "page" : undefined}
          onClick={close}
        >
          {cta.label}
        </Link>
      </li>
    </>
  );

  return (
    <>
      {/* Wide screens: the menu sits in the header row. */}
      <nav aria-label={strings.label} className="hidden lg:block">
        <ul className="flex items-center gap-x-6">{links}</ul>
      </nav>

      {/* Narrow screens: one button that opens the same menu underneath. */}
      <button
        type="button"
        className="btn btn--line-dark lg:hidden"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        onKeyDown={(event) => {
          if (event.key === "Escape") close();
        }}
      >
        <span aria-hidden="true" className="grid gap-[5px]">
          <span className="block h-[3px] w-5 rounded bg-current" />
          <span className="block h-[3px] w-5 rounded bg-current" />
          <span className="block h-[3px] w-5 rounded bg-current" />
        </span>
        {open ? strings.close : strings.open}
      </button>
      <nav
        id={panelId}
        aria-label={strings.label}
        hidden={!open}
        className="basis-full lg:hidden"
        onKeyDown={(event) => {
          if (event.key === "Escape") close();
        }}
      >
        <ul className="grid gap-1 border-t-[3px] border-dashed border-cream-300 pt-3 pb-2">
          {links}
        </ul>
      </nav>
    </>
  );
}
