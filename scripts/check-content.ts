/**
 * Checks every file in `content/` before it is published.
 *
 *   npm run check:content    Errors stop the check. Warnings are listed.
 *   npm run check:launch     Warnings also stop the check. Run before going live.
 *
 * An error means a file is broken (a missing date, a misspelled status).
 * A warning means something is still unfinished (a TODO note, an unverified
 * parking spot, a Spanish page older than its English original).
 */
import fs from "node:fs";
import path from "node:path";
import {
  CONTENT_DIR,
  ContentError,
  getFaq,
  getGlossary,
  getHome,
  getPage,
  getParking,
  getPeople,
  getProject,
  getResources,
  getSite,
  getTakeAction,
  getUpdate,
  listEvents,
  listPageSlugs,
  listProjects,
  listUpdates,
} from "../src/lib/content/load";

const launch = process.argv.includes("--launch");
const errors: string[] = [];
const warnings: string[] = [];

function attempt(label: string, load: () => unknown) {
  try {
    load();
  } catch (error) {
    if (error instanceof ContentError) errors.push(error.message.trim());
    else errors.push(`${label}: ${(error as Error).message}`);
  }
}

// 1. Every file must match its schema.
attempt("site.yaml", getSite);
attempt("home.yaml", getHome);
attempt("parking.yaml", getParking);
attempt("resources.yaml", getResources);
attempt("take-action.yaml", getTakeAction);
attempt("people.yaml", getPeople);
attempt("faq.yaml", getFaq);
attempt("glossary.yaml", getGlossary);
attempt("events", listEvents);
for (const locale of ["en", "es"] as const) {
  for (const slug of listPageSlugs()) attempt(`pages/${slug}`, () => getPage(slug, locale));
  attempt("updates", () => listUpdates(locale));
  attempt("projects", () => listProjects(locale));
}

if (errors.length === 0) {
  // 2. A Spanish text must not be older than the English it translates.
  const stale = (kind: string, slug: string, english?: string, spanish?: string) => {
    if (english && spanish && spanish < english) {
      warnings.push(
        `${kind}/${slug}.es.md was last updated ${spanish}, but the English version changed on ${english}. Update the Spanish text.`,
      );
    }
  };
  for (const slug of listPageSlugs()) {
    const es = getPage(slug, "es");
    if (!es.fallback) stale("pages", slug, getPage(slug, "en").meta.updated, es.meta.updated);
    if (es.meta.translation === "pending") {
      warnings.push(`pages/${slug}.es.md: the translation is still marked "pending" review.`);
    }
  }
  for (const project of listProjects("en")) {
    const es = getProject(project.slug, "es");
    if (es && !es.fallback) stale("projects", project.slug, project.meta.updated, es.meta.updated);
    if (project.meta.status === "to-confirm") {
      warnings.push(`projects/${project.slug}.en.md: the status is still "to-confirm".`);
    }
  }
  for (const update of listUpdates("en")) {
    const es = getUpdate(update.slug, "es");
    if (es && !es.fallback && es.meta.translation !== "reviewed") {
      warnings.push(`updates/${update.slug}.es.md: the translation has not been marked "reviewed" yet.`);
    }
  }

  // 3. Parking spots that nobody has verified yet.
  for (const location of getParking().locations) {
    if (location.verification.status !== "verified") {
      warnings.push(`parking.yaml: "${location.name.en}" is not verified yet.`);
    }
  }

  // 4. Email recipients and organizations nobody has confirmed yet.
  for (const recipient of getTakeAction().recipients) {
    if (!recipient.confirmed) {
      warnings.push(`take-action.yaml: recipient ${recipient.email} is not confirmed yet.`);
    }
  }
  for (const group of getResources().groups) {
    for (const item of group.items) {
      if (!item.confirmed) warnings.push(`resources.yaml: "${item.name}" is not confirmed yet.`);
    }
  }

  // 5. Notes to editors that are still in the files.
  const walk = (dir: string): string[] =>
    fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
      const full = path.join(dir, entry.name);
      return entry.isDirectory() ? walk(full) : [full];
    });
  for (const file of walk(CONTENT_DIR)) {
    const lines = fs.readFileSync(file, "utf8").split(/\r?\n/);
    const count = lines.filter((line) => /TODO/.test(line)).length;
    if (count) {
      const name = path.relative(CONTENT_DIR, file).split(path.sep).join("/");
      warnings.push(`${name}: ${count} TODO note${count === 1 ? "" : "s"} left.`);
    }
  }

  // 6. Site-level launch blockers.
  const site = getSite();
  if (site.url.includes("svsc.example")) {
    warnings.push("site.yaml: `url` is still the placeholder address.");
  }
  if (launch && site.draft) {
    warnings.push("site.yaml: `draft` is still true. Set it to false to go live.");
  }
}

const rule = "-".repeat(60);
if (errors.length) {
  console.error(`\n${rule}\n${errors.length} content error${errors.length === 1 ? "" : "s"}\n${rule}`);
  for (const error of errors) console.error(`\n${error}`);
}
if (warnings.length) {
  console.log(`\n${rule}\n${warnings.length} thing${warnings.length === 1 ? "" : "s"} still unfinished\n${rule}`);
  for (const warning of warnings) console.log(`  - ${warning}`);
}

if (errors.length || (launch && warnings.length)) {
  console.error(
    launch && !errors.length
      ? "\nNot ready to launch: finish the items above first.\n"
      : "\nContent check failed.\n",
  );
  process.exit(1);
}
console.log(`\nContent check passed${warnings.length ? ", with unfinished items listed above" : ""}.\n`);
