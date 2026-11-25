// Spanish twin: src/app/(es)/es/about/faq/page.tsx
// Keep the two files in step. `npm run check:routes` reports any mismatch.
import { FaqView, faqMetadata } from "@/views/faq";

export const metadata = faqMetadata("en");

export default function Page() {
  return <FaqView locale="en" />;
}
