import { cacheLife, cacheTag } from "next/cache";
import published from "@/data/published.json";
import type { SiteData } from "@/data/site";
import type { L } from "@/i18n/config";
import { withBase } from "@/lib/base-path";

/**
 * Where the Django admin runs, when the site can reach it (your own computer or server).
 * Left empty on hosts without the admin (Vercel): the site then shows the published copy.
 */
export const CONTENT_API_URL = (process.env.CONTENT_API_URL ?? "").replace(/\/$/, "");

/** Cache tag dropped by /api/revalidate whenever something is saved in the admin. */
export const CONTENT_TAG = "content";

/** The copy written by `manage.py publish_site` (see backend/). */
const snapshot = published as unknown as SiteData<L>;

async function fetchSite(): Promise<SiteData<L>> {
  "use cache";
  cacheLife("hours");
  cacheTag(CONTENT_TAG);

  const response = await fetch(`${CONTENT_API_URL}/api/content/`, { signal: AbortSignal.timeout(2500) });
  if (!response.ok) throw new Error(`Content API answered ${response.status}`);
  return (await response.json()) as SiteData<L>;
}

/** The site's public address: set in the admin, or taken from the host. */
function publicUrl(fromAdmin: string) {
  if (process.env.SITE_URL) return process.env.SITE_URL.replace(/\/$/, "");
  if (fromAdmin && !fromAdmin.includes("example.com")) return fromAdmin;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return fromAdmin || "https://example.com";
}

/**
 * The site's content: live from the admin when it is reachable, otherwise the
 * published copy, so the site never goes blank.
 */
export async function loadSite(): Promise<SiteData<L>> {
  let data = snapshot;
  if (CONTENT_API_URL) {
    try {
      data = await fetchSite();
    } catch {
      // The admin is not running: keep the published copy.
    }
  }
  return withAssetBase({ ...data, profile: { ...data.profile, url: publicUrl(data.profile.url) } });
}

/** Pictures and files ("/media/…", "/projects/…", "/cv-uz.pdf") get the site's folder in front. */
const ASSET = /^\/(media|projects|images|cv-)/;

function withAssetBase<T>(value: T): T {
  if (typeof value === "string") return (ASSET.test(value) ? withBase(value) : value) as T;
  if (Array.isArray(value)) return value.map(withAssetBase) as T;
  if (typeof value === "object" && value !== null) {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, withAssetBase(item)])) as T;
  }
  return value;
}
