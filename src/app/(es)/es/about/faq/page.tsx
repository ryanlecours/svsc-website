// English twin: src/app/(en)/about/faq/page.tsx
// Keep the two files in step. `npm run check:routes` reports any mismatch.
import { FaqView, faqMetadata } from "@/views/faq";

export const metadata = faqMetadata("es");

export default function Page() {
  return <FaqView locale="es" />;
}
