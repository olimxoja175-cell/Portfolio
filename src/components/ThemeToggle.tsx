"use client";

import { flushSync } from "react-dom";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { useContent } from "@/components/LocaleProvider";

/**
 * Switches between the dark and light themes. Where the browser supports
 * view transitions, the new theme opens as a circle growing from the button.
 * The icon is chosen by CSS (.when-dark / .when-light), so it is right on the
 * very first paint, before React knows the saved theme.
 */
export default function ThemeToggle({ className = "" }: { className?: string }) {
  const { setTheme } = useTheme();
  const { ui } = useContent();

  const toggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    const root = document.documentElement;
    const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    const apply = () => {
      root.setAttribute("data-theme", next);
      root.style.colorScheme = next;
      flushSync(() => setTheme(next));
    };

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || typeof document.startViewTransition !== "function") {
      apply();
      return;
    }

    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    const x = left + width / 2;
    const y = top + height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

    document
      .startViewTransition(apply)
      .ready.then(() => {
        root.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 700, easing: "cubic-bezier(0.65, 0, 0.35, 1)", pseudoElement: "::view-transition-new(root)" },
        );
      })
      .catch(() => {});
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className={`grid h-10 w-10 place-items-center rounded-full border border-line-strong text-fg transition-[border-color,background-color,transform] duration-300 hover:border-fg active:scale-90 ${className}`}
    >
      <span className="when-dark">
        <Sun size={17} strokeWidth={1.8} aria-hidden="true" />
        <span className="sr-only">{ui.header.toLight}</span>
      </span>
      <span className="when-light">
        <Moon size={17} strokeWidth={1.8} aria-hidden="true" />
        <span className="sr-only">{ui.header.toDark}</span>
      </span>
    </button>
  );
}
