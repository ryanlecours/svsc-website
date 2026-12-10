/**
 * Builds the two machine-readable feeds: the calendar (.ics) that phones and
 * computers can subscribe to, and the RSS feed of updates.
 */
import { localePath, t, type Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { getSite, listEvents, listUpdates, type EventItem } from "@/lib/content/load";
import { absoluteUrl, siteUrl } from "@/lib/site";

// --- Calendar ---------------------------------------------------------------

function icsText(text: string): string {
  return text
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r?\n/g, "\\n");
}

/** Calendar files must not have lines longer than 75 bytes. */
function fold(line: string): string {
  const chunks: string[] = [];
  let rest = line;
  while (new TextEncoder().encode(rest).length > 74) {
    let cut = 74;
    while (new TextEncoder().encode(rest.slice(0, cut)).length > 74) cut -= 1;
    chunks.push(rest.slice(0, cut));
    rest = ` ${rest.slice(cut)}`;
  }
  chunks.push(rest);
  return chunks.join("\r\n");
}

const compact = (date: string) => date.replaceAll("-", "");

function nextDay(date: string): string {
  const day = new Date(`${date}T12:00:00Z`);
  day.setUTCDate(day.getUTCDate() + 1);
  return day.toISOString().slice(0, 10);
}

function vevent(event: EventItem, locale: Locale, stamp: string): string[] {
  const host = new URL(siteUrl()).host;
  const page = absoluteUrl(`${localePath(locale, "/calendar")}#${event.id}`);
  const description = [
    t(locale, event.purpose),
    event.howToTakePart ? t(locale, event.howToTakePart) : null,
    event.agendaUrl ?? null,
    page,
  ]
    .filter(Boolean)
    .join("\n\n");

  const when = event.startTime
    ? [
        `DTSTART;TZID=America/Los_Angeles:${compact(event.date)}T${event.startTime.replace(":", "")}00`,
        ...(event.endTime
          ? [
              `DTEND;TZID=America/Los_Angeles:${compact(event.date)}T${event.endTime.replace(":", "")}00`,
            ]
          : []),
      ]
    : [
        `DTSTART;VALUE=DATE:${compact(event.date)}`,
        `DTEND;VALUE=DATE:${compact(nextDay(event.date))}`,
      ];

  return [
    "BEGIN:VEVENT",
    `UID:${event.id}@${host}`,
    `DTSTAMP:${stamp}`,
    ...when,
    `SUMMARY:${icsText(
      event.cancelled
        ? `${getMessages(locale).calendar.cancelled}: ${t(locale, event.title)}`
        : t(locale, event.title),
    )}`,
    `DESCRIPTION:${icsText(description)}`,
    ...(event.place ? [`LOCATION:${icsText(t(locale, event.place))}`] : []),
    `URL:${page}`,
    `STATUS:${event.cancelled ? "CANCELLED" : event.tentative ? "TENTATIVE" : "CONFIRMED"}`,
    "END:VEVENT",
  ];
}

const pacificTime = [
  "BEGIN:VTIMEZONE",
  "TZID:America/Los_Angeles",
  "BEGIN:DAYLIGHT",
  "TZOFFSETFROM:-0800",
  "TZOFFSETTO:-0700",
  "TZNAME:PDT",
  "DTSTART:19700308T020000",
  "RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=2SU",
  "END:DAYLIGHT",
  "BEGIN:STANDARD",
  "TZOFFSETFROM:-0700",
  "TZOFFSETTO:-0800",
  "TZNAME:PST",
  "DTSTART:19701101T020000",
  "RRULE:FREQ=YEARLY;BYMONTH=11;BYDAY=1SU",
  "END:STANDARD",
  "END:VTIMEZONE",
];

/** All events, or just the ones given, as one calendar file. */
export function buildCalendar(locale: Locale, events: EventItem[] = listEvents()): string {
  const site = getSite();
  const stamp = `${new Date().toISOString().replace(/[-:]/g, "").slice(0, 15)}Z`;

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    `PRODID:-//${site.name}//Calendar//${locale.toUpperCase()}`,
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    `X-WR-CALNAME:${icsText(site.shortName)}`,
    "X-WR-TIMEZONE:America/Los_Angeles",
    ...pacificTime,
    ...events.flatMap((event) => vevent(event, locale, stamp)),
    "END:VCALENDAR",
  ]
    .map(fold)
    .join("\r\n")
    .concat("\r\n");
}

// --- RSS ---------------------------------------------------------------------

function xml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function buildFeed(locale: Locale): string {
  const site = getSite();
  const m = getMessages(locale);
  const self = absoluteUrl(locale === "es" ? "/es/feed.xml" : "/feed.xml");
  const home = absoluteUrl(localePath(locale, "/updates"));

  const items = listUpdates(locale).map((update) => {
    const link = absoluteUrl(localePath(locale, `/updates/${update.slug}`));
    return [
      "    <item>",
      `      <title>${xml(update.meta.title)}</title>`,
      `      <link>${link}</link>`,
      `      <guid isPermaLink="true">${link}</guid>`,
      `      <pubDate>${new Date(`${update.meta.date}T12:00:00-08:00`).toUTCString()}</pubDate>`,
      `      <description>${xml(update.meta.summary)}</description>`,
      "    </item>",
    ].join("\n");
  });

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    "  <channel>",
    `    <title>${xml(`${site.name}: ${m.updates.title}`)}</title>`,
    `    <link>${home}</link>`,
    `    <description>${xml(m.updates.description)}</description>`,
    `    <language>${locale}</language>`,
    `    <atom:link href="${self}" rel="self" type="application/rss+xml" />`,
    ...items,
    "  </channel>",
    "</rss>",
    "",
  ].join("\n");
}
