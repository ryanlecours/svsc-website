import { buildCalendar } from "@/lib/feeds";

// Built once, at build time, into a plain file: /calendar.ics
export const dynamic = "force-static";

export function GET() {
  return new Response(buildCalendar("en"), {
    headers: { "Content-Type": "text/calendar; charset=utf-8" },
  });
}
