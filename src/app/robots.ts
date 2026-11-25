import type { MetadataRoute } from "next";
import { getSite } from "@/lib/content/load";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  // While `draft: true` in content/site.yaml, ask search engines to stay away.
  if (getSite().draft) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
