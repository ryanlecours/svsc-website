// English twin: src/app/(en)/projects/[slug]/page.tsx
// Keep the two files in step. `npm run check:routes` reports any mismatch.
import { ProjectView, projectMetadata, projectParams } from "@/views/projects";

type Props = PageProps<"/es/projects/[slug]">;

// Only the pages listed by generateStaticParams exist. Anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return projectParams();
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return projectMetadata("es", slug);
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <ProjectView locale="es" slug={slug} />;
}
