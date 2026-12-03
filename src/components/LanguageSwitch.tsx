"use client";

import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { useContent } from "@/components/LocaleProvider";
import { LOCALE_COOKIE, localeNames, locales, switchLocalePath, type Locale } from "@/i18n/config";
import { BASE_PATH } from "@/lib/base-path";

function rememberLocale(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=${BASE_PATH || "/"}; max-age=31536000; samesite=lax`;
}

/** EN / UZ / RU. Remembers the choice in a cookie and reloads the page in the new language. */
export default function LanguageSwitch({ id = "lang" }: { id?: string }) {
  const { locale, ui } = useContent();
  const pathname = usePathname();

  const choose = (next: Locale) => {
    if (next === locale) return;
    rememberLocale(next);
    // A full load, so the document language, metadata and content all follow.
    window.location.assign(BASE_PATH + switchLocalePath(pathname, next) + window.location.hash);
  };

  return (
    <div role="group" aria-label={ui.header.language} className="flex w-fit items-center rounded-full border border-line-strong p-1">
      {locales.map((item) => {
        const active = item === locale;
        return (
          <button
            key={item}
            type="button"
            lang={item}
            onClick={() => choose(item)}
            aria-pressed={active}
            title={localeNames[item]}
            className={`relative rounded-full px-2.5 py-1 font-mono text-[0.7rem] tracking-wider uppercase transition-colors duration-300 ${
              active ? "text-on-accent" : "text-muted hover:text-fg"
            }`}
          >
            {active && (
              <motion.span
                layoutId={`${id}-active`}
                className="absolute inset-0 rounded-full bg-accent"
                transition={{ type: "spring", stiffness: 400, damping: 34 }}
              />
            )}
            <span className="relative" aria-hidden="true">{item}</span>
            <span className="sr-only">{localeNames[item]}</span>
          </button>
        );
      })}
    </div>
  );
}
