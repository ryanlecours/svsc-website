// Spanish twin: src/app/(es)/es/resources/page.tsx
// Keep the two files in step. `npm run check:routes` reports any mismatch.
import { ResourcesView, resourcesMetadata } from "@/views/resources";

export const metadata = resourcesMetadata("en");

export default function Page() {
  return <ResourcesView locale="en" />;
}
