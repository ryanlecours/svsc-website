import { listEvents } from "@/lib/content/load";
import { buildCalendar } from "@/lib/feeds";

// One small calendar file per event, for "Add to my calendar":
// /calendar/event/<event id>.ics

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return listEvents().map((event) => ({ file: `${event.id}.ics` }));
}

export async function GET(_request: Request, context: RouteContext<"/calendar/event/[file]">) {
  const { file } = await context.params;
  const event = listEvents().find((item) => `${item.id}.ics` === file);
  if (!event) return new Response("Not found", { status: 404 });

  return new Response(buildCalendar("en", [event]), {
    headers: { "Content-Type": "text/calendar; charset=utf-8" },
  });
}
