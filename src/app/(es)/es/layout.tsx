import type { Viewport } from "next";
import type { ReactNode } from "react";
import "../../globals.css";
import { RootShell } from "@/components/root-shell";
import { rootMetadata } from "@/lib/seo";

// Spanish pages live in this folder. The English twin of every page lives in
// src/app/(en)/.

export const metadata = rootMetadata("es");

export const viewport: Viewport = { themeColor: "#2f5d3a" };

export default function SpanishLayout({ children }: { children: ReactNode }) {
  return <RootShell locale="es">{children}</RootShell>;
}
