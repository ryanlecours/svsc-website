import type { Metadata } from "next";
import Link from "next/link";
import { SurfaceBar, Tag } from "@/components/bits";
import { PageHeader } from "@/components/page-header";
import { localePath, t, type Locale } from "@/i18n/config";
import { fill, getMessages } from "@/i18n/messages";
import { getParking } from "@/lib/content/load";
import { formatDate } from "@/lib/dates";
import { pageMetadata } from "@/lib/seo";

export function parkingMetadata(locale: Locale): Metadata {
  const m = getMessages(locale);
  return pageMetadata({
    locale,
    path: "/plan-a-visit/where-to-park",
    title: m.parking.seoTitle,
    description: m.parking.description,
  });
}

export function ParkingView({ locale }: { locale: Locale }) {
  const m = getMessages(locale);
  const parking = getParking();
  const anyUnverified = parking.locations.some((l) => l.verification.status !== "verified");
  const number = new Intl.NumberFormat(locale === "es" ? "es-US" : "en-US");

  return (
    <>
      <PageHeader
        locale={locale}
        crumbs={[{ label: m.nav.plan, href: "/plan-a-visit" }]}
        title={m.parking.title}
        lead={m.parking.lead}
        updated={parking.updated}
        translationPending={locale === "es"}
      />

      <div className="wrap pb-24">
        {anyUnverified ? (
          <p className="max-w-[44rem] border-2 border-ink-900 bg-sign-yellow px-5 py-4 font-semibold shadow-[0_4px_0_var(--color-ink-900)]">
            {m.parking.unverified}
          </p>
        ) : null}

        <ol className="mt-12 grid gap-14">
          {parking.locations.map((location) => {
            const v = location.verification;
            return (
              <li key={location.id}>
                <article
                  aria-labelledby={`place-${location.id}`}
                  className="grid grid-cols-[minmax(0,1fr)] gap-x-14 gap-y-8 border-t-[3px] border-dashed border-cream-300 pt-9 lg:grid-cols-[21rem_minmax(0,1fr)]"
                >
                  <div>
                    <h2
                      id={`place-${location.id}`}
                      className="text-[clamp(1.6rem,1.35rem+1vw,2rem)] leading-[1.1] font-extrabold tracking-[-0.012em]"
                    >
                      {t(locale, location.name)}
                    </h2>
                    {location.managedBy ? (
                      <p className="mt-2 text-[0.98rem] text-ink-700">
                        {m.parking.managedBy}: {t(locale, location.managedBy)}
                      </p>
                    ) : null}
                    <p className="mt-4">
                      {v.status === "verified" && v.date && v.by ? (
                        <Tag variant="solid">
                          {fill(m.parking.verifiedOn, {
                            date: formatDate(v.date, locale),
                            by: v.by,
                          })}
                        </Tag>
                      ) : (
                        <Tag variant="hatch">{m.parking.notVerified}</Tag>
                      )}
                    </p>
                    <p className="mt-4">{t(locale, location.note)}</p>
                    {v.status !== "verified" && v.toConfirm ? (
                      <p className="mt-3 text-[0.98rem] text-ink-700">
                        <span className="font-semibold">{m.parking.stillChecking}</span>{" "}
                        {t(locale, v.toConfirm)}
                      </p>
                    ) : null}
                    {location.links?.length ? (
                      <ul className="mt-4 grid gap-2">
                        {location.links.map((link) => (
                          <li key={link.url}>
                            <a
                              href={link.url}
                              className="font-semibold text-forest-800 underline decoration-2 underline-offset-4 hover:text-cedar-800"
                            >
                              {t(locale, link.label)}
                            </a>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>

                  <div>
                    <h3 className="text-[1.15rem] font-bold text-ink-700">{m.parking.routes}</h3>
                    {location.routes.length ? (
                      <ul className="mt-4 grid gap-8">
                        {location.routes.map((route) => (
                          <li key={route.id} className="max-w-[38rem]">
                            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                              <h4 className="text-[1.4rem] leading-tight font-extrabold">
                                {t(locale, route.name)}
                              </h4>
                              {route.trailforksUrl ? (
                                <a
                                  href={route.trailforksUrl}
                                  className="text-[0.98rem] font-semibold text-forest-800 underline decoration-2 underline-offset-4 hover:text-cedar-800"
                                >
                                  {m.parking.map}
                                </a>
                              ) : null}
                            </div>
                            {route.note ? (
                              <p className="mt-1 text-ink-700">{t(locale, route.note)}</p>
                            ) : null}

                            <dl className="mt-4 grid max-w-[30rem] grid-cols-3 gap-x-6">
                              <Stat
                                label={m.parking.distance}
                                value={number.format(route.distanceMiles)}
                                unit={m.parking.miles}
                              />
                              <Stat
                                label={m.parking.climb}
                                value={number.format(route.climbFeet)}
                                unit={m.parking.feet}
                              />
                              <Stat
                                label={`${m.parking.time} (${m.parking.estimate})`}
                                value={number.format(route.rideMinutes)}
                                unit={m.parking.minutes}
                              />
                            </dl>

                            <div className="mt-4 max-w-[30rem]">
                              <p className="mb-1.5 text-[0.98rem] font-semibold">
                                {m.parking.surface}
                              </p>
                              <SurfaceBar
                                surface={route.surface}
                                labels={{
                                  trail: m.parking.trail,
                                  dirtRoad: m.parking.dirtRoad,
                                  paved: m.parking.paved,
                                }}
                              />
                            </div>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-3 text-ink-700">{m.parking.noRoutes}</p>
                    )}
                  </div>
                </article>
              </li>
            );
          })}
        </ol>

        <div className="mt-14 max-w-[46rem] border-t-[3px] border-dashed border-cream-300 pt-8">
          <p className="text-ink-700">{t(locale, parking.figuresSource)}</p>
          <p className="mt-5">
            <Link href={localePath(locale, "/gate-13")} className="more">
              {m.parking.whyChanged}
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}

function Stat({ label, value, unit }: { label: string; value: string; unit: string }) {
  return (
    <div className="flex flex-col">
      {/* The label comes first for screen readers; the number is shown first. */}
      <dt className="order-2 mt-1 text-[0.98rem] leading-snug text-ink-700">{label}</dt>
      <dd className="font-display order-1 text-[1.9rem] leading-none font-extrabold">
        {value} <span className="text-[1.05rem] font-bold">{unit}</span>
      </dd>
    </div>
  );
}
