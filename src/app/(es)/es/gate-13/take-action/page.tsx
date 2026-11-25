// English twin: src/app/(en)/gate-13/take-action/page.tsx
// Keep the two files in step. `npm run check:routes` reports any mismatch.
import { TakeActionView, takeActionMetadata } from "@/views/take-action";

export const metadata = takeActionMetadata("es");

export default function Page() {
  return <TakeActionView locale="es" />;
}
