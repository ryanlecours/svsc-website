import { buildFeed } from "@/lib/feeds";

// Built once, at build time, into a plain file: /feed.xml
export const dynamic = "force-static";

export function GET() {
  return new Response(buildFeed("en"), {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
