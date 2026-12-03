import type { Locale } from "@/i18n/config";
import { buildContent, type Content } from "@/i18n/content";
import { loadSite } from "@/lib/site-data";

/** Server side: everything the site shows in one language, read from the admin. */
export async function loadContent(locale: Locale): Promise<Content> {
  return buildContent(await loadSite(), locale);
}
