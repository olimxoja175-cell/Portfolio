import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { loadSite } from "@/lib/site-data";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const site = await loadSite();
  const base = site.profile.url;
  const entry = (path: string, priority: number) =>
    locales.map((locale) => ({
      url: `${base}/${locale}${path}`,
      changeFrequency: "monthly" as const,
      priority,
      alternates: { languages: Object.fromEntries(locales.map((l) => [l, `${base}/${l}${path}`])) },
    }));

  return [...entry("", 1), ...site.projects.flatMap((p) => entry(`/work/${p.slug}`, 0.7))];
}
