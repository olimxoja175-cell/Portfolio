import type { MetadataRoute } from "next";
import { loadSite } from "@/lib/site-data";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const site = await loadSite();
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${site.profile.url}/sitemap.xml`,
  };
}
