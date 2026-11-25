import { localeTags, type Locale } from "@/i18n/config";

/** Noon UTC, so the calendar day never shifts with the time zone. */
function atNoonUtc(iso: string): Date {
  return new Date(`${iso}T12:00:00Z`);
}

/** "2027-04-01" -> "April 1, 2027" or "1 de abril de 2027" */
export function formatDate(iso: string, locale: Locale): string {
  return new Intl.DateTimeFormat(localeTags[locale], {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(atNoonUtc(iso));
}

/** "2027-04-01" -> "Thursday, April 1, 2027" */
export function formatDateWithWeekday(iso: string, locale: Locale): string {
  return new Intl.DateTimeFormat(localeTags[locale], {
    dateStyle: "full",
    timeZone: "UTC",
  }).format(atNoonUtc(iso));
}

/** The pieces shown on a calendar leaf. */
export function dateParts(iso: string, locale: Locale) {
  const date = atNoonUtc(iso);
  const part = (options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(localeTags[locale], { ...options, timeZone: "UTC" }).format(date);
  return {
    month: part({ month: "short" }).replace(".", ""),
    day: part({ day: "numeric" }),
    year: part({ year: "numeric" }),
  };
}

/** "2027-04" -> "April 2027" */
export function formatMonth(isoMonth: string, locale: Locale): string {
  const label = new Intl.DateTimeFormat(localeTags[locale], {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(atNoonUtc(`${isoMonth}-15`));
  return label.charAt(0).toUpperCase() + label.slice(1);
}

/** "18:30" -> "6:30 PM" or "6:30 p. m." */
export function formatTime(time: string, locale: Locale): string {
  const [hours, minutes] = time.split(":").map(Number);
  const date = new Date(Date.UTC(2000, 0, 1, hours, minutes));
  return new Intl.DateTimeFormat(localeTags[locale], {
    hour: "numeric",
    minute: "2-digit",
    timeZone: "UTC",
  }).format(date);
}
