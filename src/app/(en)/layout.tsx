import type { Viewport } from "next";
import type { ReactNode } from "react";
import "../globals.css";
import { RootShell } from "@/components/root-shell";
import { rootMetadata } from "@/lib/seo";

// English pages live in this folder. The Spanish twin of every page lives in
// src/app/(es)/es/. Each language has its own layout so that <html lang> is
// correct, which screen readers rely on for pronunciation.

export const metadata = rootMetadata("en");

export const viewport: Viewport = { themeColor: "#2f5d3a" };

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return <RootShell locale="en">{children}</RootShell>;
}
