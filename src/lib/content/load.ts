/**
 * Reads the files in `content/` and checks them against the schemas.
 *
 * Everything here runs at build time (and in the content check). Nothing in
 * this file runs in a visitor's browser.
 */
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import YAML from "yaml";
import { z } from "zod";
import type { Locale } from "@/i18n/config";
import {
  EventSchema,
  FaqSchema,
  GlossarySchema,
  HomeSchema,
  PageSchema,
  ParkingSchema,
  PeopleSchema,
  ProjectSchema,
  ResourcesSchema,
  SiteSchema,
  TakeActionSchema,
  UpdateSchema,
  type EventMeta,
  type PageMeta,
  type ProjectMeta,
  type UpdateMeta,
} from "./schemas";

export const CONTENT_DIR = path.join(process.cwd(), "content");

/** Drafts are hidden unless SHOW_DRAFTS=1 (useful while writing). */
const showDrafts = process.env.SHOW_DRAFTS === "1";

export class ContentError extends Error {
  constructor(
    public file: string,
    public issues: string[],
  ) {
    super(
      `\nContent problem in content/${file}:\n` +
        issues.map((i) => `  - ${i}`).join("\n") +
        "\n",
    );
    this.name = "ContentError";
  }
}

function rel(file: string): string {
  return path.relative(CONTENT_DIR, file).split(path.sep).join("/");
}

/**
 * Leaves out empty answers, so an optional box someone typed in and then
 * cleared ("" in the file, which the editor at /admin can write) counts as
 * not filled in. A required box left empty is still reported as missing.
 */
export function dropBlanks(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(dropBlanks);
  if (value && typeof value === "object" && !(value instanceof Date)) {
    const kept: Record<string, unknown> = {};
    for (const [key, inner] of Object.entries(value)) {
      const cleaned = dropBlanks(inner);
      const blank =
        cleaned === null ||
        cleaned === undefined ||
        (typeof cleaned === "string" && cleaned.trim() === "") ||
        (typeof cleaned === "object" && !Array.isArray(cleaned) && Object.keys(cleaned).length === 0);
      if (!blank) kept[key] = cleaned;
    }
    return kept;
  }
  return value;
}

function validate<S extends z.ZodType>(schema: S, data: unknown, file: string): z.infer<S> {
  const result = schema.safeParse(dropBlanks(data));
  if (result.success) return result.data;
  const issues = result.error.issues.map((issue) => {
    const where = issue.path.length ? issue.path.join(".") : "(top of file)";
    return `${where}: ${issue.message}`;
  });
  throw new ContentError(rel(file), issues);
}

function parseYaml(source: string, file: string): unknown {
  try {
    return YAML.parse(source);
  } catch (error) {
    throw new ContentError(rel(file), [
      `This file is not valid YAML: ${(error as Error).message}`,
    ]);
  }
}

const cache = new Map<string, unknown>();
function memo<T>(key: string, load: () => T): T {
  if (!cache.has(key)) cache.set(key, load());
  return cache.get(key) as T;
}

function readYaml<S extends z.ZodType>(name: string, schema: S): z.infer<S> {
  return memo(name, () => {
    const file = path.join(CONTENT_DIR, name);
    if (!fs.existsSync(file)) {
      throw new ContentError(name, ["This file is missing."]);
    }
    return validate(schema, parseYaml(fs.readFileSync(file, "utf8"), file), file);
  });
}

function readMarkdown<S extends z.ZodType>(
  file: string,
  schema: S,
): { meta: z.infer<S>; body: string } {
  const source = fs.readFileSync(file, "utf8");
  let parsed: matter.GrayMatterFile<string>;
  try {
    parsed = matter(source, {
      engines: { yaml: (s: string) => YAML.parse(s) as object },
    });
  } catch (error) {
    throw new ContentError(rel(file), [
      `The settings block at the top (between the --- lines) is not valid YAML: ${(error as Error).message}`,
    ]);
  }
  return { meta: validate(schema, parsed.data, file), body: parsed.content.trim() };
}

/** A long text that may or may not exist in the requested language. */
export type Doc<M> = {
  slug: string;
  meta: M;
  body: string;
  /** The language the text is actually written in. */
  lang: Locale;
  /** True when Spanish was asked for but only English exists. */
  fallback: boolean;
  /** True when a Spanish file exists at all. */
  hasSpanish: boolean;
};

function readDoc<S extends z.ZodType>(
  dir: string,
  slug: string,
  locale: Locale,
  schema: S,
): Doc<z.infer<S>> | null {
  const en = path.join(CONTENT_DIR, dir, `${slug}.en.md`);
  const es = path.join(CONTENT_DIR, dir, `${slug}.es.md`);
  if (!fs.existsSync(en)) return null;
  const hasSpanish = fs.existsSync(es) && !isPlaceholder(es);
  if (locale === "es" && hasSpanish) {
    return { slug, ...readMarkdown(es, schema), lang: "es", fallback: false, hasSpanish };
  }
  return {
    slug,
    ...readMarkdown(en, schema),
    lang: "en",
    fallback: locale === "es",
    hasSpanish,
  };
}

/**
 * The editor at /admin always saves a Spanish file next to the English one.
 * When nobody has written the Spanish yet, that file has no title and no
 * text. It is treated as missing, so the Spanish site shows the English.
 */
export function isPlaceholder(file: string): boolean {
  let parsed: matter.GrayMatterFile<string>;
  try {
    parsed = matter(fs.readFileSync(file, "utf8"), {
      engines: { yaml: (s: string) => YAML.parse(s) as object },
    });
  } catch {
    return false; // A broken file is reported by readMarkdown.
  }
  const title = (parsed.data as { title?: unknown }).title;
  const noTitle = title === undefined || title === null || String(title).trim() === "";
  return noTitle && parsed.content.trim() === "";
}

function listSlugs(dir: string): string[] {
  const full = path.join(CONTENT_DIR, dir);
  if (!fs.existsSync(full)) return [];
  return fs
    .readdirSync(full)
    .filter((name) => name.endsWith(".en.md"))
    .map((name) => name.slice(0, -".en.md".length))
    .sort();
}

// --- Single files ----------------------------------------------------------

export const getSite = () => readYaml("site.yaml", SiteSchema);
export const getHome = () => readYaml("home.yaml", HomeSchema);
export const getParking = () => readYaml("parking.yaml", ParkingSchema);
export const getResources = () => readYaml("resources.yaml", ResourcesSchema);
export const getTakeAction = () => readYaml("take-action.yaml", TakeActionSchema);
export const getPeople = () => readYaml("people.yaml", PeopleSchema);

export function getFaq() {
  const faq = readYaml("faq.yaml", FaqSchema);
  return { items: faq.items.filter((item) => showDrafts || !item.draft) };
}

export function getGlossary() {
  const glossary = readYaml("glossary.yaml", GlossarySchema);
  return { terms: glossary.terms.filter((term) => showDrafts || !term.draft) };
}

// --- Long pages ------------------------------------------------------------

export function getPage(slug: string, locale: Locale): Doc<PageMeta> {
  const doc = readDoc("pages", slug, locale, PageSchema);
  if (!doc) throw new ContentError(`pages/${slug}.en.md`, ["This page file is missing."]);
  return doc;
}

export const listPageSlugs = () => listSlugs("pages");

// --- Updates ---------------------------------------------------------------

export function getUpdate(slug: string, locale: Locale): Doc<UpdateMeta> | null {
  return readDoc("updates", slug, locale, UpdateSchema);
}

/** Newest first. */
export function listUpdates(locale: Locale): Doc<UpdateMeta>[] {
  return listSlugs("updates")
    .map((slug) => getUpdate(slug, locale)!)
    .filter((doc) => showDrafts || !doc.meta.draft)
    .sort((a, b) => b.meta.date.localeCompare(a.meta.date));
}

// --- Projects --------------------------------------------------------------

export function getProject(slug: string, locale: Locale): Doc<ProjectMeta> | null {
  return readDoc("projects", slug, locale, ProjectSchema);
}

export function listProjects(locale: Locale): Doc<ProjectMeta>[] {
  return listSlugs("projects")
    .map((slug) => getProject(slug, locale)!)
    .filter((doc) => showDrafts || !doc.meta.draft)
    .sort((a, b) => a.meta.order - b.meta.order);
}

// --- Events ----------------------------------------------------------------

export type EventItem = EventMeta & { id: string };

/** Earliest first. */
export function listEvents(): EventItem[] {
  return memo("events", () => {
    const dir = path.join(CONTENT_DIR, "events");
    if (!fs.existsSync(dir)) return [];
    return fs
      .readdirSync(dir)
      .filter((name) => name.endsWith(".yaml"))
      .map((name) => {
        const file = path.join(dir, name);
        const meta = validate(EventSchema, parseYaml(fs.readFileSync(file, "utf8"), file), file);
        return { id: name.slice(0, -".yaml".length), ...meta };
      })
      .filter((event) => showDrafts || !event.draft)
      .sort((a, b) =>
        `${a.date}T${a.startTime ?? "00:00"}`.localeCompare(`${b.date}T${b.startTime ?? "00:00"}`),
      );
  });
}

/** Today's date in Sudden Valley, as YYYY-MM-DD. Fixed at build time. */
export function todayInSuddenValley(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Los_Angeles",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

export function splitEvents(events: EventItem[] = listEvents()) {
  const today = todayInSuddenValley();
  return {
    upcoming: events.filter((event) => event.date >= today),
    past: events.filter((event) => event.date < today).reverse(),
  };
}
