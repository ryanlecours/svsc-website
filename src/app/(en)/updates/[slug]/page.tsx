// Spanish twin: src/app/(es)/es/updates/[slug]/page.tsx
// Keep the two files in step. `npm run check:routes` reports any mismatch.
import { UpdateView, updateMetadata, updateParams } from "@/views/updates";

type Props = PageProps<"/updates/[slug]">;

// Only the pages listed by generateStaticParams exist. Anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return updateParams();
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return updateMetadata("en", slug);
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <UpdateView locale="en" slug={slug} />;
}
