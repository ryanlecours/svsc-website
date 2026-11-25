// Spanish twin: src/app/(es)/es/about/page.tsx
// Keep the two files in step. `npm run check:routes` reports any mismatch.
import { MarkdownPageView, markdownPageMetadata } from "@/views/markdown-page";

export const metadata = markdownPageMetadata("en", "about");

export default function Page() {
  return <MarkdownPageView locale="en" slug="about" />;
}
