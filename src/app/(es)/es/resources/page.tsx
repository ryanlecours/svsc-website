// English twin: src/app/(en)/resources/page.tsx
// Keep the two files in step. `npm run check:routes` reports any mismatch.
import { ResourcesView, resourcesMetadata } from "@/views/resources";

export const metadata = resourcesMetadata("es");

export default function Page() {
  return <ResourcesView locale="es" />;
}
