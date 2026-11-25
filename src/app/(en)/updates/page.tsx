// Spanish twin: src/app/(es)/es/updates/page.tsx
// Keep the two files in step. `npm run check:routes` reports any mismatch.
import { UpdatesIndexView, updatesIndexMetadata } from "@/views/updates";

export const metadata = updatesIndexMetadata("en");

export default function Page() {
  return <UpdatesIndexView locale="en" />;
}
