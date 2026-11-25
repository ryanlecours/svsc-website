// Spanish twin: src/app/(es)/es/calendar/page.tsx
// Keep the two files in step. `npm run check:routes` reports any mismatch.
import { CalendarView, calendarMetadata } from "@/views/calendar";

export const metadata = calendarMetadata("en");

export default function Page() {
  return <CalendarView locale="en" />;
}
