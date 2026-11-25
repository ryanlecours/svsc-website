import { buildCalendar } from "@/lib/feeds";

// Built once, at build time, into a plain file: /es/calendar.ics
export const dynamic = "force-static";

export function GET() {
  return new Response(buildCalendar("es"), {
    headers: { "Content-Type": "text/calendar; charset=utf-8" },
  });
}
