import type { MetadataRoute } from "next";
import { pageUpdated, SITE_URL } from "@/lib/site";

// Only real, indexable pages, each with the date its content last changed
// (kept by hand in lib/site.ts, so the dates stay honest).
export default function sitemap(): MetadataRoute.Sitemap {
  return Object.entries(pageUpdated).map(([path, date]) => ({
    url: path === "/" ? SITE_URL : `${SITE_URL}${path}`,
    lastModified: date,
  }));
}
