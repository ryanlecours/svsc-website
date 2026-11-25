// English twin: src/app/(en)/updates/page.tsx
// Keep the two files in step. `npm run check:routes` reports any mismatch.
import { UpdatesIndexView, updatesIndexMetadata } from "@/views/updates";

export const metadata = updatesIndexMetadata("es");

export default function Page() {
  return <UpdatesIndexView locale="es" />;
}
