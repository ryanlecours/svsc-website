import { buildFeed } from "@/lib/feeds";

// Built once, at build time, into a plain file: /es/feed.xml
export const dynamic = "force-static";

export function GET() {
  return new Response(buildFeed("es"), {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
