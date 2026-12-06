import type { Metadata } from "next";
import Link from "next/link";
import { Contours, DateLeaf, JsonLd, Photo, PlankLink, Tag } from "@/components/bits";
import { Slideshow } from "@/components/slideshow";
import { localePath, t, type Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import {
  getHome,
  getSite,
  listProjects,
  listUpdates,
  splitEvents,
} from "@/lib/content/load";
import { formatDate, formatDateWithWeekday } from "@/lib/dates";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl, siteUrl } from "@/lib/site";

export function homeMetadata(locale: Locale): Metadata {
  const site = getSite();
  return pageMetadata({
    locale,
    path: "/",
    title: `${site.name} (${site.shortName})`,
    description: t(locale, site.description),
    absoluteTitle: true,
  });
}

/** "One. Two." -> ["One.", "Two."] so the second sentence can be set apart. */
function sentences(text: string): [string, string | null] {
  const index = text.indexOf(". ");
  if (index === -1) return [text, null];
  return [text.slice(0, index + 1), text.slice(index + 2)];
}

export function HomeView({ locale }: { locale: Locale }) {
  const m = getMessages(locale);
  const site = getSite();
  const home = getHome();
  const href = (path: string) => localePath(locale, path);

  const headline = t(locale, home.headline);
  const [first, second] = sentences(headline);
  const longHeadline = headline.length > 62;
  const [welcomeFirst, welcomeRest] = sentences(t(locale, home.welcome));
  const latest = listUpdates(locale)[0];
  const nextEvent = splitEvents().upcoming[0];
  const projects = listProjects(locale);

  // On a Spanish page, say so when an item is only available in English.
  const inEnglish = (fallback: boolean) =>
    fallback ? (
      <span lang={locale}>
        <Tag>{m.common.inEnglish}</Tag>
      </span>
    ) : null;

  return (
    <>
      {/* The sign, and the signpost beside it. */}
      <section className="wrap pt-4 pb-16 sm:pt-8 lg:pb-20">
        <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-x-10 gap-y-9 lg:grid-cols-[1.65fr_1fr]">
          <div className="signboard lg:py-12">
            <p className="nameplate">{t(locale, home.kicker)}</p>
            <h1
              className={`mt-5 text-[clamp(2.15rem,1.25rem+3.2vw,3.3rem)] leading-[1.03] font-extrabold tracking-[-0.022em] ${
                // A long headline (Spanish runs longer) steps down a size on
                // wide screens, so the button stays on the first screen.
                longHeadline ? "lg:text-[2.9rem]" : ""
              }`}
            >
              {first}
              {second ? (
                <>
                  {" "}
                  <span className="block text-sign-yellow">{second}</span>
                </>
              ) : null}
            </h1>
            <p className="mt-5 max-w-[42rem] text-[clamp(1.1rem,1.04rem+0.3vw,1.2rem)] leading-[1.5]">
              {welcomeFirst}
              {/* The second sentence is kept for wide screens, so the sign and
                  the first signpost plank both fit on a phone's first screen. */}
              {welcomeRest ? <span className="hidden lg:inline"> {welcomeRest}</span> : null}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link href={href("/get-involved")} className="btn btn--cream">
                {m.home.primaryCta}
              </Link>
              <Link href="#projects" className="btn btn--line hidden sm:inline-flex">
                {m.home.secondaryCta}
              </Link>
              <Link href="#projects" className="more sm:hidden">
                {m.home.secondaryCta}
              </Link>
            </div>
          </div>

          <div>
            <nav aria-label={m.home.answersLabel}>
              <ul className="signpost">
                {home.quickAnswers.map((answer) => (
                  <li key={answer.href}>
                    <PlankLink href={href(answer.href)}>{t(locale, answer.question)}</PlankLink>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Trail day photos, fading from one to the next. */}
            <Slideshow
              slides={home.slideshow.map((slide) => ({
                src: slide.src,
                alt: t(locale, slide.alt),
                caption: t(locale, slide.caption),
              }))}
              strings={m.home.slideshow}
              className="mt-2"
            />
          </div>
        </div>

        {locale === "es" ? (
          <p className="mt-8">
            <Tag variant="hatch">{m.common.translationPending}</Tag>
          </p>
        ) : null}
      </section>

      {/* The notice board. */}
      <section className="wrap pb-20 lg:pb-24" aria-labelledby="board-title">
        <h2 id="board-title" className="section-title">
          {m.home.boardTitle}
        </h2>
        <p className="lead mt-3">{m.home.boardLead}</p>

        <div className="board mt-8">
          <div className="grid grid-cols-[minmax(0,1fr)] gap-x-6 gap-y-7 md:grid-cols-6">
            <article className="notice notice--yellow tilt-l md:col-span-4">
              <p>
                <Tag variant="ink">{m.home.noticeLabel}</Tag>
              </p>
              <h3 className="mt-4 max-w-[22ch]">{t(locale, home.gate13.title)}</h3>
              <p className="mt-4 max-w-[40rem]">{t(locale, home.gate13.text)}</p>
              <ul className="mt-6 flex flex-wrap gap-x-7 gap-y-3">
                <li>
                  <Link href={href("/gate-13")} className="more">
                    {m.home.gate13What}
                  </Link>
                </li>
                <li>
                  <Link href={href("/plan-a-visit/where-to-park")} className="more">
                    {m.home.gate13Park}
                  </Link>
                </li>
                <li>
                  <Link href={href("/gate-13/take-action")} className="more">
                    {m.home.gate13Act}
                  </Link>
                </li>
              </ul>
            </article>

            <article className="notice tilt-r md:col-span-2 md:self-start">
              <h3>{m.home.nextUp}</h3>
              {nextEvent ? (
                <div className="mt-4 flex items-start gap-4">
                  <DateLeaf date={nextEvent.date} locale={locale} />
                  <p className="leading-snug">
                    <span className="font-display block text-[1.12rem] font-bold">
                      {t(locale, nextEvent.title)}
                    </span>
                    <time dateTime={nextEvent.date} className="mt-1 block text-ink-700">
                      {formatDateWithWeekday(nextEvent.date, locale)}
                    </time>
                  </p>
                </div>
              ) : (
                <p className="mt-3 text-ink-700">{m.home.noEvents}</p>
              )}
              <p className="mt-5">
                <Link href={href("/calendar")} className="more">
                  {m.home.fullCalendar}
                </Link>
              </p>
            </article>

            <article className="notice tilt-r md:col-span-3 lg:col-span-2">
              <h3>{m.home.workTitle}</h3>
              <p className="mt-3 text-ink-700">{m.home.workText}</p>
              <p className="mt-5">
                <Link href={href("/get-involved#work-parties")} className="more">
                  {m.home.workCta}
                </Link>
              </p>
            </article>

            <article className="notice tilt-l md:col-span-3 lg:col-span-2">
              <h3>{m.home.latestUpdate}</h3>
              {latest ? (
                <div className="mt-3" lang={latest.fallback ? "en" : undefined}>
                  <p className="text-[0.98rem] text-ink-700">
                    <time dateTime={latest.meta.date}>{formatDate(latest.meta.date, locale)}</time>
                  </p>
                  <p className="font-display mt-1 text-[1.2rem] leading-snug font-bold">
                    <Link
                      href={href(`/updates/${latest.slug}`)}
                      className="text-forest-900 underline decoration-2 underline-offset-4 hover:text-cedar-800"
                    >
                      {latest.meta.title}
                    </Link>
                  </p>
                  {latest.fallback ? <p className="mt-2">{inEnglish(true)}</p> : null}
                </div>
              ) : null}
              <p className="mt-5">
                <Link href={href("/updates")} className="more">
                  {m.home.allUpdates}
                </Link>
              </p>
            </article>

            <article className="notice tilt-r md:col-span-6 lg:col-span-2">
              <h3>{m.home.stayTitle}</h3>
              <p className="mt-3 text-ink-700">{m.home.stayText}</p>
              <p className="mt-5">
                <a
                  href={`mailto:${site.contactEmail}?subject=${encodeURIComponent("SVSC updates")}`}
                  className="btn btn--green"
                >
                  {m.home.stayCta}
                </a>
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* What SVSC is working on. */}
      <section id="projects" className="wrap pb-20 lg:pb-28" aria-labelledby="projects-title">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-x-14 gap-y-8 lg:grid-cols-[1fr_1.55fr]">
          <div>
            <h2 id="projects-title" className="section-title">
              {m.home.projectsTitle}
            </h2>
            <p className="mt-4 max-w-[30rem] text-ink-700">{m.home.projectsLead}</p>
            <p className="mt-6">
              <Link href={href("/projects")} className="more">
                {m.home.allProjects}
              </Link>
            </p>
          </div>

          <ul className="rows">
            {projects.map((project) => (
              <li key={project.slug} className="flex gap-4" lang={project.fallback ? "en" : undefined}>
                <span className="blaze mt-[0.45rem]" aria-hidden="true" />
                <div>
                  <h3 className="text-[1.4rem] leading-tight font-extrabold">
                    <Link
                      href={href(`/projects/${project.slug}`)}
                      className="text-forest-900 underline decoration-2 underline-offset-4 hover:text-cedar-800"
                    >
                      {project.meta.title}
                    </Link>
                  </h3>
                  <p className="mt-2 max-w-[38rem] text-ink-700">{project.meta.summary}</p>
                  <p className="mt-3 flex flex-wrap gap-2" lang={locale}>
                    <Tag variant={project.meta.status === "to-confirm" ? "hatch" : "solid"}>
                      {m.projects.statuses[project.meta.status]}
                    </Tag>
                    {inEnglish(project.fallback)}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* A few photos of the trails and the work. */}
      {home.photos.length > 0 && (
        <section className="wrap pb-20 lg:pb-28" aria-labelledby="photos-title">
          <h2 id="photos-title" className="section-title">
            {m.home.photosTitle}
          </h2>
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {home.photos.map((photo) => (
              <li key={photo.src}>
                <Photo
                  src={photo.src}
                  alt={t(locale, photo.alt)}
                  caption={t(locale, photo.caption)}
                  className="h-full"
                />
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* The close: come take part. */}
      <section className="on-green relative isolate overflow-hidden bg-forest-700 text-cream-50">
        <Contours className="absolute inset-0 -z-10 h-full w-full text-cream-50 opacity-[0.16]" />
        <div className="wrap py-20 md:py-28">
          <h2 className="max-w-[15ch] text-[clamp(2.3rem,1.3rem+4vw,4.2rem)] leading-[1.02] font-extrabold tracking-[-0.02em]">
            {t(locale, home.involve.title)}
          </h2>
          <p className="mt-6 max-w-[36rem] text-[clamp(1.15rem,1.05rem+0.5vw,1.35rem)] leading-[1.45]">
            {t(locale, home.involve.text)}
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link href={href("/calendar")} className="btn btn--cream">
              {m.home.involveWork}
            </Link>
            <Link href={href("/gate-13/take-action")} className="btn btn--line">
              {m.home.involveSpeak}
            </Link>
            <Link href={href("/get-involved")} className="btn btn--line">
              {m.home.involveMore}
            </Link>
          </div>
        </div>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: site.name,
          alternateName: site.shortName,
          url: siteUrl(),
          email: site.contactEmail,
          description: t(locale, site.description),
          areaServed: "Sudden Valley, Washington",
          sameAs: [site.social?.instagram, site.social?.facebook].filter(Boolean),
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: site.name,
          alternateName: site.shortName,
          url: absoluteUrl(href("/")),
          inLanguage: locale,
        }}
      />
    </>
  );
}
