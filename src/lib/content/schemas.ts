/**
 * The shape of every content file in `content/`.
 *
 * If a file does not match its schema, `npm run check:content` and the build
 * both fail with a message that names the file and the field. That is how a
 * missing date or a misspelled status gets caught before it is published.
 */
import { z } from "zod";

/** A date written as YYYY-MM-DD. */
export const IsoDate = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Write dates as YYYY-MM-DD, for example 2027-04-01");

/** A time written as HH:MM on a 24-hour clock. */
export const ClockTime = z
  .string()
  .regex(/^\d{2}:\d{2}$/, "Write times as HH:MM on a 24-hour clock, for example 18:30");

/** Short text in English, with Spanish beside it when it has been translated. */
export const Localized = z.object({
  en: z.string().min(1),
  es: z.string().min(1).optional(),
});

const Link = z.object({ label: Localized, url: z.url() });

/** "reviewed" once a fluent speaker has signed off; "pending" until then. */
export const TranslationStatus = z.enum(["reviewed", "pending"]);

// ---------------------------------------------------------------------------
// content/site.yaml
// ---------------------------------------------------------------------------

export const SiteSchema = z.object({
  name: z.string().min(1),
  shortName: z.string().min(1),
  /** The public address of the site, with no trailing slash. */
  url: z.url(),
  contactEmail: z.email(),
  description: Localized,
  social: z
    .object({
      instagram: z.url().optional(),
      facebook: z.url().optional(),
    })
    .optional(),
  /** Who to thank for the photos, shown in the footer. Leave out for no credit. */
  photoCredit: z.string().min(1).optional(),
  /**
   * While true, every page shows a "draft" banner and tells search engines
   * not to index it. Set to false only when the launch checklist is done.
   */
  draft: z.boolean(),
  features: z.object({
    emailSignup: z.boolean(),
    poll: z.boolean(),
    donations: z.boolean(),
  }),
});
export type Site = z.infer<typeof SiteSchema>;

// ---------------------------------------------------------------------------
// content/home.yaml
// ---------------------------------------------------------------------------

export const HomeSchema = z.object({
  kicker: Localized,
  headline: Localized,
  welcome: Localized,
  quickAnswers: z
    .array(
      z.object({
        question: Localized,
        /** A path on this site, for example /plan-a-visit/where-to-park */
        href: z.string().startsWith("/"),
      }),
    )
    .min(1)
    .max(4),
  gate13: z.object({
    title: Localized,
    text: Localized,
  }),
  /**
   * The slideshow under the signpost at the top of the homepage. Same shape
   * as `photos` below. Keep the captions short: they sit in a narrow column.
   */
  slideshow: z
    .array(
      z.object({
        src: z.string().regex(/^\/images\/[a-z0-9-]+\.jpg$/),
        alt: Localized,
        caption: Localized,
      }),
    )
    .max(20)
    .default([]),
  /**
   * The row of photos above the closing section. Each file lives in
   * `public/images/`. `alt` says what is in the photo, for people who
   * cannot see it.
   */
  photos: z
    .array(
      z.object({
        src: z.string().regex(/^\/images\/[a-z0-9-]+\.jpg$/),
        alt: Localized,
        caption: Localized,
      }),
    )
    .max(3)
    .default([]),
  involve: z.object({
    title: Localized,
    text: Localized,
  }),
});
export type Home = z.infer<typeof HomeSchema>;

// ---------------------------------------------------------------------------
// content/pages/*.md  (long pages, one file per language)
// ---------------------------------------------------------------------------

export const PageSchema = z.object({
  /** The heading shown at the top of the page. */
  title: z.string().min(1),
  /** The title shown in search results and browser tabs. Defaults to `title`. */
  seoTitle: z.string().min(1).optional(),
  /** One or two sentences for search results. Keep it under 160 characters. */
  description: z.string().min(1).max(200),
  /** A sentence or two under the heading. */
  lead: z.string().min(1).optional(),
  updated: IsoDate,
  /** Spanish files only. */
  translation: TranslationStatus.optional(),
  /** Gate 13 page: the three-line summary at the top. */
  inShort: z.array(z.string().min(1)).optional(),
});
export type PageMeta = z.infer<typeof PageSchema>;

// ---------------------------------------------------------------------------
// content/parking.yaml
// ---------------------------------------------------------------------------

const Surface = z
  .object({
    /** Whole-number percentages. They should add up to about 100. */
    trail: z.number().min(0).max(100),
    dirtRoad: z.number().min(0).max(100),
    paved: z.number().min(0).max(100),
  })
  .refine((s) => Math.abs(s.trail + s.dirtRoad + s.paved - 100) <= 2, {
    message: "Surface percentages should add up to 100",
  });

const RouteSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  name: Localized,
  distanceMiles: z.number().positive(),
  climbFeet: z.number().min(0),
  descentFeet: z.number().min(0),
  /** An estimate. The page labels it as one. */
  rideMinutes: z.number().positive(),
  surface: Surface,
  trailforksUrl: z.url().optional(),
  /** A plain sentence about traffic exposure on this route. */
  note: Localized.optional(),
  /** Written turn-by-turn directions, one step per line. */
  directions: z.array(Localized).optional(),
});

const Verification = z
  .object({
    status: z.enum(["verified", "to-confirm"]),
    /** The day someone at SVSC last checked this location. */
    date: IsoDate.optional(),
    /** Who checked it (a name or a role). */
    by: z.string().min(1).optional(),
    /** What still has to be confirmed before this can be marked verified. */
    toConfirm: Localized.optional(),
  })
  .refine((v) => v.status !== "verified" || (v.date && v.by), {
    message: 'A "verified" location needs both `date` and `by`',
  });

const ParkingLocation = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  name: Localized,
  managedBy: Localized.optional(),
  note: Localized,
  links: z.array(Link).optional(),
  verification: Verification,
  routes: z.array(RouteSchema),
});

export const ParkingSchema = z.object({
  updated: IsoDate,
  figuresSource: Localized,
  locations: z.array(ParkingLocation).min(1),
});
export type Parking = z.infer<typeof ParkingSchema>;
export type ParkingLocationT = z.infer<typeof ParkingLocation>;
export type ParkingRoute = z.infer<typeof RouteSchema>;

// ---------------------------------------------------------------------------
// content/events/*.yaml  (one file per event)
// ---------------------------------------------------------------------------

export const EventKind = z.enum([
  "work-party",
  "svsc-meeting",
  "public-meeting",
  "deadline",
  "community",
]);

export const EventSchema = z.object({
  title: Localized,
  kind: EventKind,
  date: IsoDate,
  /** Leave both times out for an all-day event or a deadline. */
  startTime: ClockTime.optional(),
  endTime: ClockTime.optional(),
  place: Localized.optional(),
  meetingUrl: z.url().optional(),
  purpose: Localized,
  howToTakePart: Localized.optional(),
  /** The official agenda or record, when there is one. */
  agendaUrl: z.url().optional(),
  tentative: z.boolean().optional(),
  /** Called off. It stays on the calendar with a "Cancelled" tag so nobody shows up for it. */
  cancelled: z.boolean().optional(),
  draft: z.boolean().optional(),
});
export type EventMeta = z.infer<typeof EventSchema>;

// ---------------------------------------------------------------------------
// content/updates/*.md  (dated updates, one file per language)
// ---------------------------------------------------------------------------

export const UpdateSchema = z.object({
  title: z.string().min(1),
  date: IsoDate,
  summary: z.string().min(1).max(240),
  sources: z.array(z.object({ label: z.string().min(1), url: z.url() })).optional(),
  nextDecision: z
    .object({ date: IsoDate.optional(), text: z.string().min(1) })
    .optional(),
  translation: TranslationStatus.optional(),
  draft: z.boolean().optional(),
});
export type UpdateMeta = z.infer<typeof UpdateSchema>;

// ---------------------------------------------------------------------------
// content/projects/*.md  (one file per language)
// ---------------------------------------------------------------------------

export const ProjectStatus = z.enum([
  "idea",
  "proposed",
  "being-studied",
  "funded",
  "in-progress",
  "complete",
  /** Use only while a page is still being written. */
  "to-confirm",
]);
export type ProjectStatusT = z.infer<typeof ProjectStatus>;

export const ProjectSchema = z.object({
  title: z.string().min(1),
  summary: z.string().min(1).max(240),
  status: ProjectStatus,
  where: z.string().min(1).optional(),
  involved: z.array(z.string().min(1)).optional(),
  publicCan: z.string().min(1).optional(),
  links: z.array(z.object({ label: z.string().min(1), url: z.url() })).optional(),
  /** Lower numbers are listed first. */
  order: z.number(),
  updated: IsoDate,
  translation: TranslationStatus.optional(),
  draft: z.boolean().optional(),
});
export type ProjectMeta = z.infer<typeof ProjectSchema>;

// ---------------------------------------------------------------------------
// content/resources.yaml
// ---------------------------------------------------------------------------

const FinderLink = z.object({
  label: Localized,
  /** Either a path on this site ("/get-involved") or a full web address. */
  href: z.string().min(1),
});

export const ResourcesSchema = z.object({
  finder: z.array(
    z.object({
      id: z.string().regex(/^[a-z0-9-]+$/),
      question: Localized,
      answer: Localized,
      links: z.array(FinderLink).min(1),
    }),
  ),
  groups: z.array(
    z.object({
      id: z.string().regex(/^[a-z0-9-]+$/),
      title: Localized,
      items: z.array(
        z.object({
          name: z.string().min(1),
          handles: Localized,
          url: z.url(),
          /** Set to true once someone has checked the link and the description. */
          confirmed: z.boolean().optional(),
        }),
      ),
    }),
  ),
});
export type Resources = z.infer<typeof ResourcesSchema>;

// ---------------------------------------------------------------------------
// content/faq.yaml, content/glossary.yaml, content/people.yaml
// ---------------------------------------------------------------------------

export const FaqSchema = z.object({
  items: z.array(
    z.object({
      id: z.string().regex(/^[a-z0-9-]+$/),
      question: Localized,
      answer: Localized,
      draft: z.boolean().optional(),
    }),
  ),
});
export type Faq = z.infer<typeof FaqSchema>;

export const GlossarySchema = z.object({
  terms: z.array(
    z.object({
      term: z.string().min(1),
      definition: Localized,
      draft: z.boolean().optional(),
    }),
  ),
});
export type Glossary = z.infer<typeof GlossarySchema>;

const ClubText = Localized.required();

export const PeopleSchema = z.object({
  title: ClubText,
  intro: ClubText,
  translation: TranslationStatus,
  people: z.array(
    z.object({
      name: z.string().min(1),
      role: ClubText.optional(),
      photo: z.string().regex(/^\/images\/[a-z0-9-]+\.jpg$/),
      alt: ClubText,
      bio: ClubText,
    }),
  ),
});
export type People = z.infer<typeof PeopleSchema>;

// ---------------------------------------------------------------------------
// content/take-action.yaml
// ---------------------------------------------------------------------------

export const TakeActionSchema = z.object({
  updated: IsoDate,
  intro: Localized,
  subject: Localized,
  recipients: z
    .array(
      z.object({
        email: z.email(),
        name: z.string().min(1),
        why: Localized,
        /** Set to true once SVSC has confirmed this recipient and their role. */
        confirmed: z.boolean(),
      }),
    )
    .min(1),
  body: Localized,
});
export type TakeAction = z.infer<typeof TakeActionSchema>;
