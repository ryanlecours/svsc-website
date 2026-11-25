// English twin: src/app/(en)/page.tsx
// Keep the two files in step. `npm run check:routes` reports any mismatch.
import { HomeView, homeMetadata } from "@/views/home";

export const metadata = homeMetadata("es");

export default function Page() {
  return <HomeView locale="es" />;
}
