// Spanish twin: src/app/(es)/es/accessibility/page.tsx
// Keep the two files in step. `npm run check:routes` reports any mismatch.
import { MarkdownPageView, markdownPageMetadata } from "@/views/markdown-page";

export const metadata = markdownPageMetadata("en", "accessibility");

export default function Page() {
  return <MarkdownPageView locale="en" slug="accessibility" />;
}
