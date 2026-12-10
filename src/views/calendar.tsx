import type { Metadata } from "next";
import { DateLeaf, JsonLd, Photo, Tag } from "@/components/bits";
import { PageHeader } from "@/components/page-header";
import { t, type Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { splitEvents, type EventItem } from "@/lib/content/load";
import { formatDateWithWeekday, formatMonth, formatTime } from "@/lib/dates";
import { pageMetadata } from "@/lib/seo";

export function calendarMetadata(locale: Locale): Metadata {
  const m = getMessages(locale);
  return pageMetadata({
    locale,
    path: "/calendar",
    title: m.calendar.seoTitle,
    description: m.calendar.description,
  });
}

function byMonth(events: EventItem[]): [string, EventItem[]][] {
  const months = new Map<string, EventItem[]>();
  for (const event of events) {
    const key = event.date.slice(0, 7);
    months.set(key, [...(months.get(key) ?? []), event]);
  }
  return [...months.entries()];
}

export function CalendarView({ locale }: { locale: Locale }) {
  const m = getMessages(locale);
  const { upcoming, past } = splitEvents();
  const feed = locale === "es" ? "/es/calendar.ics" : "/calendar.ics";

  return (
    <>
      <PageHeader locale={locale} title={m.calendar.title} lead={m.calendar.lead} />

      <div className="wrap pb-24">
        <section aria-labelledby="upcoming" className="max-w-[52rem]">
          <h2 id="upcoming" className="section-title">
            {m.calendar.upcoming}
          </h2>

          {upcoming.length ? (
            byMonth(upcoming).map(([month, events]) => (
              <div key={month} className="mt-8">
                <h3 className="text-[1.25rem] font-bold text-ink-700">{formatMonth(month, locale)}</h3>
                <ul className="rows mt-3">
                  {events.map((event) => (
                    <EventRow key={event.id} event={event} locale={locale} />
                  ))}
                </ul>
              </div>
            ))
          ) : (
            <p className="mt-4 text-ink-700">{m.calendar.none}</p>
          )}
        </section>

        {/* A paper notice, pinned up like the ones on the homepage board. */}
        <section aria-labelledby="subscribe" className="notice tilt-r mt-14 max-w-[36rem]">
          <h2 id="subscribe" className="text-[1.3rem] font-extrabold">
            {m.calendar.subscribe}
          </h2>
          <p className="mt-2 text-ink-700">{m.calendar.subscribeHint}</p>
          <p className="mt-4">
            <a href={feed} className="btn btn--green">
              {m.calendar.subscribe}
            </a>
          </p>
        </section>

        <Photo
          src="/images/work-party-walking-in.jpg"
          alt={m.calendar.photoAlt}
          caption={m.calendar.photoCaption}
          className="mt-16 max-w-[44rem]"
        />

        {past.length ? (
          <section aria-labelledby="past" className="mt-16 max-w-[52rem]">
            <h2 id="past" className="section-title">
              {m.calendar.past}
            </h2>
            <ul className="rows mt-6">
              {past.map((event) => (
                <EventRow key={event.id} event={event} locale={locale} />
              ))}
            </ul>
          </section>
        ) : null}
      </div>

      {upcoming.map((event) => (
        <JsonLd
          key={event.id}
          data={{
            "@context": "https://schema.org",
            "@type": "Event",
            name: t(locale, event.title),
            description: t(locale, event.purpose),
            startDate: event.startTime ? `${event.date}T${event.startTime}` : event.date,
            ...(event.endTime ? { endDate: `${event.date}T${event.endTime}` } : {}),
            eventStatus: event.cancelled
              ? "https://schema.org/EventCancelled"
              : "https://schema.org/EventScheduled",
            eventAttendanceMode: event.meetingUrl
              ? "https://schema.org/OnlineEventAttendanceMode"
              : "https://schema.org/OfflineEventAttendanceMode",
            ...(event.place
              ? { location: { "@type": "Place", name: t(locale, event.place) } }
              : event.meetingUrl
                ? { location: { "@type": "VirtualLocation", url: event.meetingUrl } }
                : {}),
            organizer: { "@type": "Organization", name: "Sudden Valley Safe Cycling" },
          }}
        />
      ))}
    </>
  );
}

function EventRow({ event, locale }: { event: EventItem; locale: Locale }) {
  const m = getMessages(locale);
  const time = event.startTime
    ? event.endTime
      ? `${formatTime(event.startTime, locale)} – ${formatTime(event.endTime, locale)}`
      : formatTime(event.startTime, locale)
    : m.calendar.allDay;
  const link =
    "font-semibold text-forest-800 underline decoration-2 underline-offset-4 hover:text-cedar-800";

  return (
    <li id={event.id} className="flex items-start gap-5">
      <DateLeaf date={event.date} locale={locale} />
      <div className="min-w-0">
        <p className="flex flex-wrap items-center gap-2">
          <Tag>{m.calendar.kinds[event.kind]}</Tag>
          {event.cancelled ? (
            <Tag variant="ink">{m.calendar.cancelled}</Tag>
          ) : event.tentative ? (
            <Tag variant="hatch">{m.calendar.tentative}</Tag>
          ) : null}
        </p>
        <h4
          className={`mt-2 text-[1.4rem] leading-tight font-extrabold${event.cancelled ? " line-through decoration-2" : ""}`}
        >
          {t(locale, event.title)}
        </h4>
        <p className="mt-1 text-ink-700">
          <time dateTime={event.startTime ? `${event.date}T${event.startTime}` : event.date}>
            {formatDateWithWeekday(event.date, locale)}
            {event.startTime ? `, ${time}` : ""}
          </time>
        </p>
        {event.place ? (
          <p className="mt-1 text-ink-700">
            <span className="font-semibold">{m.calendar.where}:</span> {t(locale, event.place)}
          </p>
        ) : null}
        <p className="mt-3 max-w-[40rem]">{t(locale, event.purpose)}</p>
        {event.howToTakePart && !event.cancelled ? (
          <p className="mt-2 max-w-[40rem]">
            <span className="font-semibold">{m.calendar.takePart}:</span>{" "}
            {t(locale, event.howToTakePart)}
          </p>
        ) : null}
        <ul className="mt-4 flex flex-wrap gap-x-7 gap-y-2">
          {event.meetingUrl && !event.cancelled ? (
            <li>
              <a href={event.meetingUrl} className={link}>
                {m.calendar.join}
              </a>
            </li>
          ) : null}
          {event.agendaUrl ? (
            <li>
              <a href={event.agendaUrl} className={link}>
                {m.calendar.agenda}
              </a>
            </li>
          ) : null}
          <li>
            <a href={`/calendar/event/${event.id}.ics`} className={link}>
              {m.calendar.add}
            </a>
          </li>
        </ul>
      </div>
    </li>
  );
}
