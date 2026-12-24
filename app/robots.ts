import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Every crawler may read every page, including search and AI assistants
// (Googlebot, Bingbot, OAI-SearchBot, Claude-SearchBot, Claude-User,
// PerplexityBot). The sitemap lists the indexable pages.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
