// English twin: src/app/(en)/calendar/page.tsx
// Keep the two files in step. `npm run check:routes` reports any mismatch.
import { CalendarView, calendarMetadata } from "@/views/calendar";

export const metadata = calendarMetadata("es");

export default function Page() {
  return <CalendarView locale="es" />;
}
