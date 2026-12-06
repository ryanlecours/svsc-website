import Link from "next/link";
import { localePath, type Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { getSite } from "@/lib/content/load";
import { navItems } from "@/lib/site";

export function SiteFooter({ locale }: { locale: Locale }) {
  const m = getMessages(locale);
  const site = getSite();
  const link = "underline decoration-1 underline-offset-4 hover:decoration-2 hover:text-sign-yellow";

  return (
    <footer className="site-footer on-green bg-forest-900 text-cream-50">
      <div className="beam" aria-hidden="true" />
      <div className="wrap grid gap-x-12 gap-y-10 py-14 md:grid-cols-[1.5fr_1fr_1fr]">
        <div className="max-w-[26rem]">
          <p className="font-display text-[1.5rem] leading-[1.1] font-extrabold tracking-[-0.01em]">
            {site.name}
          </p>
          <p className="mt-3 text-cream-50/90">{m.footer.blurb}</p>
          <p className="mt-5">
            <span className="font-display block text-[0.95rem] font-bold">{m.footer.contact}</span>
            <a href={`mailto:${site.contactEmail}`} className={link}>
              {site.contactEmail}
            </a>
          </p>
          {/* Social links appear only once they are filled in, in content/site.yaml. */}
          {(site.social?.instagram || site.social?.facebook) && (
            <p className="mt-5">
              <span className="font-display block text-[0.95rem] font-bold">{m.footer.follow}</span>
              <span className="flex flex-wrap gap-x-5 gap-y-1">
                {site.social?.instagram && (
                  <a href={site.social.instagram} className={link} rel="me">
                    Instagram
                  </a>
                )}
                {site.social?.facebook && (
                  <a href={site.social.facebook} className={link} rel="me">
                    Facebook
                  </a>
                )}
              </span>
            </p>
          )}
        </div>

        <nav aria-label={m.footer.find}>
          <h2 className="font-display text-[1.1rem] font-bold">{m.footer.find}</h2>
          <ul className="mt-3 grid gap-2">
            {navItems.map((item) => (
              <li key={item.key}>
                <Link href={localePath(locale, item.href)} className={link}>
                  {m.nav[item.key]}
                </Link>
              </li>
            ))}
            <li>
              <Link href={localePath(locale, "/get-involved")} className={link}>
                {m.nav.involved}
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label={m.footer.site}>
          <h2 className="font-display text-[1.1rem] font-bold">{m.footer.site}</h2>
          <ul className="mt-3 grid gap-2">
            <li>
              <Link href={localePath(locale, "/updates")} className={link}>
                {m.footer.updates}
              </Link>
            </li>
            <li>
              <Link href={localePath(locale, "/about/faq")} className={link}>
                {m.footer.faq}
              </Link>
            </li>
            <li>
              <Link href={localePath(locale, "/privacy")} className={link}>
                {m.footer.privacy}
              </Link>
            </li>
            <li>
              <Link href={localePath(locale, "/accessibility")} className={link}>
                {m.footer.accessibility}
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      <div className="border-t border-cream-50/25">
        <div className="wrap flex flex-wrap justify-between gap-x-8 gap-y-2 py-5 text-[0.98rem] text-cream-50/90">
          <p>{m.footer.wave}</p>
          <p>
            {m.footer.license}
            {site.photoCredit ? ` ${m.footer.photos.replace("{name}", site.photoCredit)}` : null}
          </p>
        </div>
      </div>
    </footer>
  );
}
