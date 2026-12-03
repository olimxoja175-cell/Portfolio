"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Lenis from "lenis";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { BASE_PATH } from "@/lib/base-path";
import { scrollToTarget, setLenis } from "@/lib/lenis";
import { LOCALE_COOKIE, localeNames, switchLocalePath, withLocale, type Locale } from "@/i18n/config";
import { useContent } from "@/components/LocaleProvider";

type Shell = {
  /** True once the loading curtain has started to lift. */
  ready: boolean;
  /** Navigate with the curtain transition. Same-page hashes just scroll. */
  navigate: (href: string, label?: string) => void;
  /** Show the same page in another language and remember the choice. */
  switchLocale: (locale: Locale) => void;
};

const ShellContext = createContext<Shell>({ ready: true, navigate: () => {}, switchLocale: () => {} });

export const useShell = () => useContext(ShellContext);

/** Set just before a language switch reloads the page; holds the scroll position to return to. */
const SWITCH_KEY = "lang-switch";

/** The greeting in the visitor's language comes first, then the rest flick past. */
const GREETINGS: Record<Locale, string> = { uz: "Salom", en: "Hello", ru: "Привет" };
const MORE_GREETINGS = ["Bonjour", "Merhaba", "Hallo", "Ciao", "Hola"];

/** How far the curved edge of the curtain bulges, as a share of the viewport height. */
const CURVE = "24vh";

/**
 * Owns everything that lives across pages: smooth scrolling, the loading
 * curtain, and the page-to-page transition that reuses the same curtain.
 */
export default function AppShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { locale } = useContent();
  const [ready, setReady] = useState(false);

  const root = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const intro = useRef<HTMLDivElement>(null);
  const word = useRef<HTMLSpanElement>(null);
  const label = useRef<HTMLDivElement>(null);

  const busy = useRef(true);
  const covering = useRef(false);
  const pendingHash = useRef<string | null>(null);
  const restoreRef = useRef<string | null | undefined>(undefined);

  /* Smooth scrolling, driven by GSAP's ticker so ScrollTrigger stays in sync. */
  useEffect(() => {
    if (prefersReducedMotion()) {
      // Entry animations still run, but effectively instantly.
      gsap.globalTimeline.timeScale(50);
      return;
    }
    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1 });
    setLenis(lenis);
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  /* Layout shifts once web fonts arrive; re-measure scroll triggers then. */
  useEffect(() => {
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
  }, []);

  /** Slides the curtain up and away; its lower edge bulges, then flattens. */
  const lift = useCallback((timeline: gsap.core.Timeline, position?: gsap.Position) => {
    timeline
      .set(".curtain-edge-bottom", { height: CURVE }, position)
      .to(panel.current, { yPercent: -100, duration: 1, ease: "power4.inOut" }, position)
      .to(".curtain-edge-bottom", { height: 0, duration: 1, ease: "power4.inOut" }, "<0.12");
    return timeline;
  }, []);

  /* Loading sequence: greetings flick past, then the curtain lifts.
     After a language switch the greetings are skipped and scroll is put back. */
  useGSAP(
    () => {
      const done = () => {
        busy.current = false;
        gsap.set(root.current, { pointerEvents: "none" });
        gsap.set(intro.current, { display: "none" });
        document.documentElement.removeAttribute("data-quick-intro");
      };

      // Read once: effects can run twice in development, and the second run must see the same answer.
      if (restoreRef.current === undefined) {
        try {
          restoreRef.current = sessionStorage.getItem(SWITCH_KEY);
          sessionStorage.removeItem(SWITCH_KEY);
        } catch {
          restoreRef.current = null; // Storage blocked: the normal intro plays.
        }
      }
      const restore = restoreRef.current;

      if (restore !== null) {
        const y = Number(restore) || 0;
        const timeline = gsap.timeline({ onComplete: done, delay: 0.25 }).add(() => {
          scrollToTarget(y, true);
          ScrollTrigger.refresh();
          setReady(true);
        });
        lift(timeline, "+=0.1");
        return;
      }

      const words = [GREETINGS[locale], ...Object.values(GREETINGS).filter((w) => w !== GREETINGS[locale]), ...MORE_GREETINGS];
      const timeline = gsap
        .timeline({ onComplete: done })
        .fromTo(intro.current, { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power2.out" })
        .to({}, { duration: 0.45 });
      words.slice(1).forEach((next) => {
        timeline.add(() => {
          if (word.current) word.current.textContent = next;
        }, "+=0.14");
      });
      timeline.to(intro.current, { opacity: 0, y: -30, duration: 0.35, ease: "power2.in" }, "+=0.3").add(() => setReady(true));
      lift(timeline);
    },
    { scope: root },
  );

  /** Brings the curtain up from below with a label on it, then runs `then`. */
  const cover = useCallback((text: string, then: () => void) => {
    busy.current = true;
    if (label.current) label.current.textContent = text;
    gsap.set(root.current, { pointerEvents: "auto" });
    gsap
      .timeline({ onComplete: then })
      .set(panel.current, { yPercent: 100 })
      .set(".curtain-edge-bottom", { height: 0 })
      .set(".curtain-edge-top", { height: CURVE })
      .to(panel.current, { yPercent: 0, duration: 0.85, ease: "power4.inOut" })
      .to(".curtain-edge-top", { height: 0, duration: 0.85, ease: "power4.inOut" }, "<0.1")
      .fromTo(label.current, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, "-=0.35");
  }, []);

  const navigate = useCallback(
    (href: string, text?: string) => {
      const [rawPath, hash] = withLocale(locale, href).split("#");
      const path = rawPath || pathname;

      if (path === pathname) {
        scrollToTarget(hash ? `#${hash}` : 0);
        return;
      }
      if (busy.current) return;
      covering.current = true;
      pendingHash.current = hash || null;
      cover(text ?? "", () => router.push(path));
    },
    [cover, locale, pathname, router],
  );

  const switchLocale = useCallback(
    (next: Locale) => {
      if (next === locale || busy.current) return;
      document.cookie = `${LOCALE_COOKIE}=${next}; path=${BASE_PATH || "/"}; max-age=31536000; samesite=lax`;
      cover(localeNames[next], () => {
        try {
          sessionStorage.setItem(SWITCH_KEY, String(Math.round(window.scrollY)));
        } catch {
          // Without storage the new language simply opens at the top.
        }
        // A full load, so the document language, metadata and fonts all follow.
        window.location.assign(BASE_PATH + switchLocalePath(pathname, next) + window.location.hash);
      });
    },
    [cover, locale, pathname],
  );

  /* The new page is mounted: put scroll where it belongs and lift the curtain. */
  useEffect(() => {
    if (!covering.current) return;
    covering.current = false;
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        scrollToTarget(pendingHash.current ? `#${pendingHash.current}` : 0, true);
        ScrollTrigger.refresh();
        const timeline = gsap
          .timeline({
            delay: 0.2,
            onComplete: () => {
              busy.current = false;
              gsap.set(root.current, { pointerEvents: "none" });
            },
          })
          .to(label.current, { opacity: 0, y: -24, duration: 0.3, ease: "power2.in" });
        lift(timeline, "-=0.1");
      }),
    );
  }, [pathname, lift]);

  const value = useMemo(() => ({ ready, navigate, switchLocale }), [ready, navigate, switchLocale]);

  return (
    <ShellContext.Provider value={value}>
      {children}

      <div ref={root} className="curtain" aria-hidden="true">
        <div ref={panel} className="curtain-panel">
          <span className="curtain-edge curtain-edge-top" />
          <span className="curtain-edge curtain-edge-bottom" />

          {/* First-load greeting */}
          <div ref={intro} className="curtain-intro absolute inset-0 grid place-items-center px-6">
            <p className="flex items-center gap-4 font-display text-[clamp(2rem,5vw,3.75rem)] leading-none font-medium tracking-[-0.03em]">
              <span className="h-2.5 w-2.5 rounded-full bg-current" />
              <span ref={word}>{GREETINGS[locale]}</span>
            </p>
          </div>

          {/* Page-transition label */}
          <div className="pointer-events-none absolute inset-0 grid place-items-center px-6 text-center">
            <div
              ref={label}
              className="font-display text-[clamp(2.5rem,8vw,7rem)] leading-none font-semibold tracking-[-0.04em] opacity-0"
            />
          </div>
        </div>
      </div>

      <noscript>
        <style>{`.curtain{display:none}`}</style>
      </noscript>
    </ShellContext.Provider>
  );
}
