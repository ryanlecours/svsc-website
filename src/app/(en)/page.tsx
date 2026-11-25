// Spanish twin: src/app/(es)/es/page.tsx
// Keep the two files in step. `npm run check:routes` reports any mismatch.
import { HomeView, homeMetadata } from "@/views/home";

export const metadata = homeMetadata("en");

export default function Page() {
  return <HomeView locale="en" />;
}
