"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { withLocale } from "@/i18n/config";
import { getLenis } from "@/lib/lenis";
import { useShell } from "@/components/AppShell";
import LanguageSwitch from "@/components/LanguageSwitch";
import { useContent } from "@/components/LocaleProvider";
import ThemeToggle from "@/components/ThemeToggle";
import Magnetic from "@/components/ui/Magnetic";
import TransitionLink from "@/components/ui/TransitionLink";

const EASE = [0.76, 0, 0.24, 1] as const;

export default function Header() {
  const { navigate } = useShell();
  const { contact, fullName, nav, profile, ui, locale } = useContent();
  const pathname = usePathname();
  // Over the hero photo the bar is white; everywhere else it follows the theme.
  const onPhoto = Boolean(profile.portrait) && pathname === `/${locale}`;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  // White only while the bar sits on the hero photo.
  const light = onPhoto && !scrolled;
  const burger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  /* The bar stays at the top; once the page moves it gets a solid backing so it reads over anything. */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* While the menu is open: freeze page scroll, close on Escape, move focus in. */
  useEffect(() => {
    if (!open) return;
    getLenis()?.stop();
    document.documentElement.style.overflow = "hidden";
    panel.current?.focus({ preventScroll: true });
    const button = burger.current;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      getLenis()?.start();
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      button?.focus({ preventScroll: true });
    };
  }, [open]);

  const go = (href: string, label: string) => {
    setOpen(false);
    // Let the menu start closing and scrolling unlock before moving.
    window.setTimeout(() => navigate(href, label), 350);
  };

  const quick = [
    { label: ui.nav.work, href: "/#work" },
    { label: ui.nav.about, href: "/#about" },
    { label: ui.nav.contact, href: "/#contact" },
  ];
  const socials = [
    { name: "Telegram", href: contact.telegram?.href },
    { name: "GitHub", href: contact.github?.href },
    { name: "LinkedIn", href: contact.linkedin?.href },
  ].filter((s) => s.href);

  return (
    <>
      {/* Top bar: fixed, follows the page down */}
      <header
        className={`fixed inset-x-0 top-0 z-40 border-b transition-[background-color,border-color,color] duration-500 ${
          scrolled ? "border-line bg-bg/85 text-fg backdrop-blur-md" : `border-transparent ${light ? "text-white" : "text-fg"}`
        }`}
      >
        <div className={`wrap flex items-center justify-between transition-[padding] duration-500 ease-(--ease-out-expo) ${scrolled ? "py-3 md:py-4" : "py-6 md:py-9"}`}>
          <TransitionLink href="/" label={ui.home} aria-label={`${fullName}, ${ui.home}`} className="group flex items-center gap-1.5 text-[1.0625rem]">
            <span className="inline-block transition-transform duration-700 ease-(--ease-out-expo) group-hover:rotate-[360deg]" aria-hidden="true">
              ©
            </span>
            <span className="keep-latin relative block h-[1.5em] overflow-hidden" aria-hidden="true">
              <span className="block transition-transform duration-700 ease-(--ease-out-expo) group-hover:-translate-y-1/2">
                <span className="block h-[1.5em] leading-[1.5em]">{ui.header.codeBy.replace("{name}", profile.firstName)}</span>
                <span className="block h-[1.5em] leading-[1.5em]">{fullName}</span>
              </span>
            </span>
          </TransitionLink>

          <div className="flex items-center gap-3 md:gap-8">
            <nav aria-label={ui.header.main} className="hidden md:block">
              <ul className="flex items-center gap-8">
                {quick.map((item) => (
                  <li key={item.href}>
                    <Magnetic strength={0.25}>
                      <TransitionLink href={item.href} className="nav-dot relative block py-2 text-[1.0625rem]">
                        {item.label}
                      </TransitionLink>
                    </Magnetic>
                  </li>
                ))}
              </ul>
            </nav>
            <LanguageSwitch tone={light ? "blend" : "surface"} className="max-[429px]:hidden" />
            <ThemeToggle className={light ? "border-white/30 hover:bg-white hover:text-black" : "border-line hover:bg-fg hover:text-bg"} />
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="site-menu"
              className="nav-dot relative py-2 text-[1.0625rem]"
            >
              {ui.header.menu}
            </button>
          </div>
        </div>
      </header>

      {/* Round button: shown while the menu is open, to close it */}
      <div
        className={`fixed top-4 right-4 z-[70] transition-transform duration-500 ease-(--ease-out-expo) md:top-7 md:right-7 ${
          open ? "scale-100" : "scale-0"
        }`}
      >
        <Magnetic strength={0.4}>
          <button
            ref={burger}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? ui.header.close : ui.header.menu}
            tabIndex={open ? 0 : -1}
            className={`fill-btn grid h-16 w-16 place-items-center rounded-full shadow-[0_10px_30px_-12px_rgb(0_0_0/0.5)] md:h-20 md:w-20 ${
              open ? "bg-accent text-bg" : "bg-fg text-bg"
            }`}
          >
            <span className="relative block h-3 w-7" aria-hidden="true">
              <span
                className={`absolute inset-x-0 top-0 h-px bg-current transition-transform duration-500 ease-(--ease-out-expo) ${open ? "translate-y-[5.5px] rotate-45" : ""}`}
              />
              <span
                className={`absolute inset-x-0 bottom-0 h-px bg-current transition-transform duration-500 ease-(--ease-out-expo) ${open ? "-translate-y-[5.5px] -rotate-45" : ""}`}
              />
            </span>
          </button>
        </Magnetic>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 z-[60] bg-black/35"
              onClick={() => setOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
            />
            <motion.div
              ref={panel}
              tabIndex={-1}
              id="site-menu"
              role="dialog"
              aria-modal="true"
              aria-label={ui.header.siteMenu}
              className="inverse fixed top-0 right-0 z-[65] h-dvh w-full bg-bg text-fg outline-none sm:w-[min(36rem,92vw)]"
              initial={{ x: "calc(100% + 140px)" }}
              animate={{ x: 0 }}
              exit={{ x: "calc(100% + 140px)" }}
              transition={{ duration: 0.85, ease: EASE }}
            >
              {/* The curved edge that leads the panel in and flattens as it settles */}
              <motion.span
                aria-hidden="true"
                className="absolute top-[-10%] right-full h-[120%] bg-bg"
                style={{ borderRadius: "100% 0 0 100% / 50% 0 0 50%", marginRight: -1 }}
                initial={{ width: 140 }}
                animate={{ width: 0 }}
                exit={{ width: 140 }}
                transition={{ duration: 0.85, ease: EASE, delay: 0.05 }}
              />

              <div data-lenis-prevent className="flex h-full flex-col overflow-y-auto px-8 pt-24 pb-8 sm:px-14 md:pt-32 md:pb-12">
                <p className="label border-b border-line pb-6 text-muted">{ui.header.navigation}</p>

                <nav aria-label={ui.header.main} className="mt-6 flex-1 md:mt-10">
                  <ul>
                    {nav.map((item, i) => (
                      <motion.li
                        key={item.href}
                        initial={{ x: 90, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: 90, opacity: 0 }}
                        transition={{ duration: 0.8, ease: EASE, delay: 0.08 + i * 0.045 }}
                      >
                        <a
                          href={withLocale(locale, item.href)}
                          onClick={(e) => {
                            e.preventDefault();
                            go(item.href, item.label);
                          }}
                          className="menu-link group relative block py-1.5 font-display text-[clamp(1.9rem,min(8vw,6.2svh),3.5rem)] leading-[1.12] font-medium tracking-[-0.035em]"
                        >
                          <span className="inline-block transition-transform duration-500 ease-(--ease-out-expo) group-hover:translate-x-5 group-focus-visible:translate-x-5">
                            {item.label}
                          </span>
                        </a>
                      </motion.li>
                    ))}
                  </ul>
                </nav>

                <motion.div
                  className="mt-10 space-y-7"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <LanguageSwitch />
                    <ThemeToggle className="border-line hover:bg-fg hover:text-bg" />
                  </div>
                  <div>
                    <p className="label mb-3 text-muted">{ui.header.elsewhere}</p>
                    <ul className="flex flex-wrap gap-x-7 gap-y-2">
                      {socials.map((s) => (
                        <li key={s.name}>
                          <a href={s.href} target="_blank" rel="noreferrer" className="link-line">
                            {s.name}
                          </a>
                        </li>
                      ))}
                      {profile.cv && (
                        <li>
                          <a href={profile.cv} download className="link-line">
                            {ui.header.resume}
                          </a>
                        </li>
                      )}
                    </ul>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
