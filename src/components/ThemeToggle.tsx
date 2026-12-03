"use client";

import { useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useContent } from "@/components/LocaleProvider";
import { getTheme, setTheme, subscribeTheme, type Theme } from "@/lib/theme";

/**
 * Dark / light switch. The icon turns over as the theme changes, and the new
 * theme spreads across the page from the button itself.
 */
export default function ThemeToggle({ className = "" }: { className?: string }) {
  // The server cannot know the theme; it renders the dark state and the
  // browser corrects it on hydration without a mismatch warning.
  const theme = useSyncExternalStore<Theme>(subscribeTheme, getTheme, () => "dark");
  const next: Theme = theme === "dark" ? "light" : "dark";
  const { ui } = useContent();
  const hint = next === "dark" ? ui.header.toDark : ui.header.toLight;

  const toggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setTheme(next, { x: r.left + r.width / 2, y: r.top + r.height / 2 });
  };

  return (
    <button
      type="button"
      onClick={toggle}
      data-theme-toggle
      aria-label={hint}
      title={hint}
      className={`group relative grid h-[2.375rem] w-[2.375rem] place-items-center overflow-hidden rounded-full border transition-colors duration-300 ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ y: 18, rotate: -70, opacity: 0 }}
          animate={{ y: 0, rotate: 0, opacity: 1 }}
          exit={{ y: -18, rotate: 70, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="grid place-items-center"
        >
          {theme === "dark" ? <Moon size={15} aria-hidden="true" /> : <Sun size={15} aria-hidden="true" />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
