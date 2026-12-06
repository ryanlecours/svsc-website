import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Photo, Tag } from "@/components/bits";
import { Markdown } from "@/components/markdown";
import { PageHeader } from "@/components/page-header";
import { localePath, type Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { getProject, listProjects } from "@/lib/content/load";
import { pageMetadata } from "@/lib/seo";

export function projectsIndexMetadata(locale: Locale): Metadata {
  const m = getMessages(locale);
  return pageMetadata({
    locale,
    path: "/projects",
    title: m.projects.seoTitle,
    description: m.projects.description,
  });
}

export function ProjectsIndexView({ locale }: { locale: Locale }) {
  const m = getMessages(locale);
  const projects = listProjects(locale);

  return (
    <>
      <PageHeader locale={locale} title={m.projects.title} lead={m.projects.lead} />
      <div className="wrap pb-24">
        <ul className="rows max-w-[52rem]">
          {projects.map((project) => (
            <li key={project.slug} className="flex gap-4">
              <span className="blaze mt-[0.5rem]" aria-hidden="true" />
              <div lang={project.fallback ? "en" : undefined}>
                <h2 className="text-[clamp(1.5rem,1.3rem+0.8vw,1.8rem)] leading-tight font-extrabold tracking-[-0.01em]">
                  <Link
                    href={localePath(locale, `/projects/${project.slug}`)}
                    className="text-forest-900 underline decoration-2 underline-offset-4 hover:text-cedar-800"
                  >
                    {project.meta.title}
                  </Link>
                </h2>
                <p className="mt-2 max-w-[40rem] text-ink-700">{project.meta.summary}</p>
                <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2" lang={locale}>
                  <Tag variant={project.meta.status === "to-confirm" ? "hatch" : "solid"}>
                    {m.projects.statuses[project.meta.status]}
                  </Tag>
                  {project.fallback ? <Tag>{m.common.inEnglish}</Tag> : null}
                  {project.meta.where ? (
                    <span className="text-[0.98rem] text-ink-700" lang={project.fallback ? "en" : undefined}>
                      {project.meta.where}
                    </span>
                  ) : null}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <Photo
          src="/images/work-party-crew-in-forest.jpg"
          alt={m.projects.photoAlt}
          caption={m.projects.photoCaption}
          className="mt-14 max-w-[44rem]"
        />
      </div>
    </>
  );
}

export function projectParams(): { slug: string }[] {
  return listProjects("en").map((project) => ({ slug: project.slug }));
}

export function projectMetadata(locale: Locale, slug: string): Metadata {
  const project = getProject(slug, locale);
  if (!project) return {};
  return pageMetadata({
    locale,
    path: `/projects/${slug}`,
    title: project.meta.title,
    description: project.meta.summary,
    translated: project.hasSpanish,
  });
}

export function ProjectView({ locale, slug }: { locale: Locale; slug: string }) {
  const m = getMessages(locale);
  const project = getProject(slug, locale);
  if (!project) notFound();
  const { meta } = project;

  return (
    <>
      <PageHeader
        locale={locale}
        crumbs={[{ label: m.nav.projects, href: "/projects" }]}
        title={meta.title}
        lead={meta.summary}
        updated={meta.updated}
        translationPending={meta.translation === "pending"}
        fallback={project.fallback}
      />
      <div className="wrap pb-24">
        <dl className="grid max-w-[46rem] gap-x-10 gap-y-5 border-y-[3px] border-dashed border-cream-300 py-6 sm:grid-cols-2">
          <div>
            <dt className="text-[0.98rem] font-semibold text-ink-700">{m.projects.status}</dt>
            <dd className="mt-1.5">
              <Tag variant={meta.status === "to-confirm" ? "hatch" : "solid"}>
                {m.projects.statuses[meta.status]}
              </Tag>
            </dd>
          </div>
          {meta.where ? (
            <div lang={project.fallback ? "en" : undefined}>
              <dt className="text-[0.98rem] font-semibold text-ink-700" lang={locale}>
                {m.projects.where}
              </dt>
              <dd className="mt-1">{meta.where}</dd>
            </div>
          ) : null}
          {meta.involved?.length ? (
            <div lang={project.fallback ? "en" : undefined}>
              <dt className="text-[0.98rem] font-semibold text-ink-700" lang={locale}>
                {m.projects.involved}
              </dt>
              <dd className="mt-1">{meta.involved.join(", ")}</dd>
            </div>
          ) : null}
          {meta.publicCan ? (
            <div lang={project.fallback ? "en" : undefined}>
              <dt className="text-[0.98rem] font-semibold text-ink-700" lang={locale}>
                {m.projects.publicCan}
              </dt>
              <dd className="mt-1">{meta.publicCan}</dd>
            </div>
          ) : null}
        </dl>

        <div lang={project.fallback ? "en" : undefined}>
          <Markdown locale={locale} className="mt-10">
            {project.body}
          </Markdown>

          {meta.links?.length ? (
            <section className="mt-12 max-w-[46rem]" aria-labelledby="read-more">
              <h2 id="read-more" className="text-[1.4rem] font-extrabold" lang={locale}>
                {m.projects.links}
              </h2>
              <ul className="mt-3 grid gap-2">
                {meta.links.map((link) => (
                  <li key={link.url}>
                    <a
                      href={link.url}
                      className="font-semibold text-forest-800 underline decoration-2 underline-offset-4 hover:text-cedar-800"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>

        <p className="mt-12">
          <Link href={localePath(locale, "/projects")} className="more">
            {m.projects.all}
          </Link>
        </p>
      </div>
    </>
  );
}
