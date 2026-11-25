// Spanish twin: src/app/(es)/es/gate-13/take-action/page.tsx
// Keep the two files in step. `npm run check:routes` reports any mismatch.
import { TakeActionView, takeActionMetadata } from "@/views/take-action";

export const metadata = takeActionMetadata("en");

export default function Page() {
  return <TakeActionView locale="en" />;
}
