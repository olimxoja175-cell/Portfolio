"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useContent } from "@/components/LocaleProvider";
import LanguageSwitch from "@/components/LanguageSwitch";
import ThemeToggle from "@/components/ThemeToggle";
import { EASE } from "@/components/ui/Reveal";

/** Which section is currently in the middle of the screen. */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const sections = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    if (!sections.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [ids]);
  return active;
}

export function Logo() {
  const { fullName, profile, locale } = useContent();
  const initials = [profile.firstName, profile.lastName].map((part) => part.charAt(0)).join("");
  return (
    <Link href={`/${locale}`} className="group flex items-center gap-3" aria-label={fullName}>
      <span className="grid h-9 w-9 place-items-center rounded-[10px] bg-accent font-mono text-[0.8rem] font-semibold text-on-accent transition-transform duration-500 ease-(--ease-out-expo) group-hover:rotate-[-8deg]">
        {initials}
      </span>
      <span className="hidden text-[0.95rem] font-semibold tracking-[-0.02em] sm:block">{fullName}</span>
    </Link>
  );
}

export default function Navbar() {
  const { nav, ui, locale } = useContent();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  const [ids] = useState(() => nav.map((item) => item.href.slice(1)));
  const active = useActiveSection(ids);

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  // Close the mobile menu with Escape, and keep the page from scrolling behind it.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div
        className={`border-b transition-[background-color,border-color,backdrop-filter] duration-500 ${
          scrolled || open ? "border-line bg-bg/80 backdrop-blur-xl" : "border-transparent"
        }`}
      >
        <div className={`wrap flex items-center justify-between gap-6 transition-[height] duration-500 ${scrolled ? "h-16" : "h-20"}`}>
          <Logo />

          <nav aria-label={ui.header.main} className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {nav.map((item) => {
                const isActive = active === item.href.slice(1);
                return (
                  <li key={item.href}>
                    <Link
                      href={`/${locale}${item.href}`}
                      aria-current={isActive ? "true" : undefined}
                      className={`relative block rounded-full px-4 py-2 text-[0.9rem] transition-colors duration-300 ${
                        isActive ? "text-fg" : "text-muted hover:text-fg"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="nav-active"
                          className="absolute inset-0 rounded-full bg-fg/[0.07]"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        />
                      )}
                      <span className="relative">{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2.5">
            <div className="hidden sm:block">
              <LanguageSwitch id="lang-desktop" />
            </div>
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="grid h-10 w-10 place-items-center rounded-full border border-line-strong transition-transform active:scale-90 lg:hidden"
            >
              {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
              <span className="sr-only">{open ? ui.header.close : ui.header.menu}</span>
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 -z-10 bg-bg pt-20 lg:hidden"
          >
            <nav aria-label={ui.header.main} className="wrap flex h-full flex-col justify-between pt-6 pb-10">
              <ul className="space-y-1">
                {nav.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: EASE, delay: 0.05 + i * 0.05 }}
                  >
                    <Link
                      href={`/${locale}${item.href}`}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline gap-4 border-b border-line py-4 text-[2rem] font-semibold tracking-[-0.04em]"
                    >
                      <span className="font-mono text-xs font-normal tracking-normal text-accent-ink">0{i + 1}</span>
                      {item.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <div className="sm:hidden">
                <LanguageSwitch id="lang-mobile" />
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
