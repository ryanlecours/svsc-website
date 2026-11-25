// Spanish twin: src/app/(es)/es/plan-a-visit/page.tsx
// Keep the two files in step. `npm run check:routes` reports any mismatch.
import { MarkdownPageView, markdownPageMetadata } from "@/views/markdown-page";

export const metadata = markdownPageMetadata("en", "plan-a-visit");

export default function Page() {
  return <MarkdownPageView locale="en" slug="plan-a-visit" />;
}
