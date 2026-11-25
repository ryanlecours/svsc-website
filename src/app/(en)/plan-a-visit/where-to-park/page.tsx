// Spanish twin: src/app/(es)/es/plan-a-visit/where-to-park/page.tsx
// Keep the two files in step. `npm run check:routes` reports any mismatch.
import { ParkingView, parkingMetadata } from "@/views/parking";

export const metadata = parkingMetadata("en");

export default function Page() {
  return <ParkingView locale="en" />;
}
