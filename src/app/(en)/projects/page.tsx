// Spanish twin: src/app/(es)/es/projects/page.tsx
// Keep the two files in step. `npm run check:routes` reports any mismatch.
import { ProjectsIndexView, projectsIndexMetadata } from "@/views/projects";

export const metadata = projectsIndexMetadata("en");

export default function Page() {
  return <ProjectsIndexView locale="en" />;
}
