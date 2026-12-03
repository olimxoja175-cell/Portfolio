"use client";

import { motion } from "framer-motion";
import { localeNames, locales } from "@/i18n/config";
import { useShell } from "@/components/AppShell";
import { useContent } from "@/components/LocaleProvider";

/**
 * UZ / RU / EN switch. The marker slides to the chosen language; the page
 * then reopens in that language at the same scroll position.
 * `tone` picks colours for the blended header ("blend") or a normal surface.
 */
export default function LanguageSwitch({ tone = "surface", className = "" }: { tone?: "blend" | "surface"; className?: string }) {
  const { locale, ui } = useContent();
  const { switchLocale } = useShell();
  const blend = tone === "blend";

  return (
    <div
      role="group"
      aria-label={ui.header.language}
      className={`relative inline-flex h-[2.375rem] items-center rounded-full border p-[3px] ${blend ? "border-white/30" : "border-line"} ${className}`}
    >
      {locales.map((code) => {
        const active = code === locale;
        return (
          <button
            key={code}
            type="button"
            lang={code}
            onClick={() => switchLocale(code)}
            aria-pressed={active}
            title={localeNames[code]}
            className="label relative h-full rounded-full px-2.5 transition-colors duration-300"
          >
            {active && (
              <motion.span
                layoutId={`lang-marker-${tone}`}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className={`absolute inset-0 rounded-full ${blend ? "bg-white" : "bg-fg"}`}
              />
            )}
            <span
              className={`relative ${
                active ? (blend ? "text-black" : "text-bg") : blend ? "opacity-60 hover:opacity-100" : "text-muted hover:text-fg"
              }`}
            >
              {code}
              <span className="sr-only"> — {localeNames[code]}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
