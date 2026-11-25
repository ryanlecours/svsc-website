// English twin: src/app/(en)/projects/page.tsx
// Keep the two files in step. `npm run check:routes` reports any mismatch.
import { ProjectsIndexView, projectsIndexMetadata } from "@/views/projects";

export const metadata = projectsIndexMetadata("es");

export default function Page() {
  return <ProjectsIndexView locale="es" />;
}
