// English twin: src/app/(en)/gate-13/page.tsx
// Keep the two files in step. `npm run check:routes` reports any mismatch.
import { Gate13View, gate13Metadata } from "@/views/gate-13";

export const metadata = gate13Metadata("es");

export default function Page() {
  return <Gate13View locale="es" />;
}
