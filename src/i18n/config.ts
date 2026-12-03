export const locales = ["en", "uz", "ru"] as const;
export type Locale = (typeof locales)[number];

/** Used when a visitor's browser language is none of the above. */
export const defaultLocale: Locale = "uz";

export const localeNames: Record<Locale, string> = {
  en: "English",
  uz: "O‘zbekcha",
  ru: "Русский",
};

/** Cookie that remembers the visitor's choice for their next visit. */
export const LOCALE_COOKIE = "lang";

/** A string in every supported language. */
export type L = Record<Locale, string>;

/** Shorthand for writing a translated string: t("English", "O‘zbekcha", "Русский"). */
export const t = (en: string, uz: string, ru: string): L => ({ en, uz, ru });

export const isLocale = (value: string | undefined): value is Locale =>
  !!value && (locales as readonly string[]).includes(value);

/** "/#work" → "/uz#work", "/work/x" → "/uz/work/x". Leaves external and already-localised links alone. */
export function withLocale(locale: Locale, href: string) {
  if (!href.startsWith("/")) return href;
  if (isLocale(href.split(/[/#?]/)[1])) return href;
  if (href === "/") return `/${locale}`;
  return `/${locale}${href.startsWith("/#") ? href.slice(1) : href}`;
}

/** The same page in another language. */
export function switchLocalePath(pathname: string, locale: Locale) {
  const parts = pathname.split("/");
  if (isLocale(parts[1])) parts[1] = locale;
  else parts.splice(1, 0, locale);
  return parts.join("/") || `/${locale}`;
}

/* ── Resolving translated content ──────────────────────────────────────── */

/** The same structure with every translated string replaced by plain text. */
export type Resolved<T> = T extends L
  ? string
  : T extends readonly (infer U)[]
    ? Resolved<U>[]
    : T extends object
      ? { [K in keyof T]: Resolved<T[K]> }
      : T;

const isL = (value: unknown): value is L =>
  typeof value === "object" &&
  value !== null &&
  locales.every((locale) => typeof (value as Record<string, unknown>)[locale] === "string");

/** Walks any content object and picks one language out of every translated string. */
export function resolve<T>(value: T, locale: Locale): Resolved<T> {
  if (isL(value)) return value[locale] as Resolved<T>;
  if (Array.isArray(value)) return value.map((item) => resolve(item, locale)) as Resolved<T>;
  if (typeof value === "object" && value !== null) {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, resolve(item, locale)])) as Resolved<T>;
  }
  return value as Resolved<T>;
}
