import type { MetadataRoute } from "next";
import { SITE_URL, isProductionSite } from "@/lib/seo";

/** Crawl everything on production; keep preview deployments out of search. */
export default function robots(): MetadataRoute.Robots {
  if (!isProductionSite) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
