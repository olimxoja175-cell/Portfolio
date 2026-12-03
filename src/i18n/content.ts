import published from "@/data/published.json";
import type { SiteData } from "@/data/site";
import { resolve, type L, type Locale, type Resolved } from "@/i18n/config";
import { ui } from "@/i18n/ui";

/** Everything the site shows, in one language. */
export type Content = SiteData & {
  ui: Resolved<typeof ui>;
  locale: Locale;
  fullName: string;
  nav: { label: string; href: string }[];
};

/** Picks one language out of the translated content and adds the interface texts. */
export function buildContent(source: SiteData<L>, locale: Locale): Content {
  const data = resolve(source, locale) as SiteData;
  const text = resolve(ui, locale);
  return {
    ...data,
    ui: text,
    locale,
    fullName: [data.profile.firstName, data.profile.lastName].filter(Boolean).join(" "),
    nav: [
      { label: text.nav.about, href: "/#about" },
      { label: text.nav.skills, href: "/#skills" },
      { label: text.nav.experience, href: "/#experience" },
      { label: text.nav.work, href: "/#work" },
      { label: text.nav.education, href: "/#education" },
      ...(data.achievements.length ? [{ label: text.nav.achievements, href: "/#achievements" }] : []),
      { label: text.nav.contact, href: "/#contact" },
    ],
  };
}

/** The published copy, used as a starting value on the client. Pages use `loadContent` instead. */
export const getContent = (locale: Locale): Content => buildContent(published as unknown as SiteData<L>, locale);
