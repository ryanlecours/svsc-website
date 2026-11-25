// English twin: src/app/(en)/about/page.tsx
// Keep the two files in step. `npm run check:routes` reports any mismatch.
import { MarkdownPageView, markdownPageMetadata } from "@/views/markdown-page";

export const metadata = markdownPageMetadata("es", "about");

export default function Page() {
  return <MarkdownPageView locale="es" slug="about" />;
}
