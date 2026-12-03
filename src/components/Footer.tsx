"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { useContent } from "@/components/LocaleProvider";
import { Logo } from "@/components/Navbar";
import { ExternalLink } from "@/components/ui/Button";
import { useContactLinks } from "@/components/sections/Contact";

const noop = () => () => {};
const currentYear = () => String(new Date().getFullYear());

export default function Footer() {
  const { nav, ui, fullName, locale } = useContent();
  // Read in the browser: the page is prerendered, so the build year could be stale.
  const year = useSyncExternalStore(noop, currentYear, () => "");
  const socials = useContactLinks().filter((link) => link.href.startsWith("http"));

  const toTop = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    document.getElementById("main")?.focus({ preventScroll: true });
  };

  return (
    <footer className="border-t border-line">
      <div className="wrap grid gap-10 py-14 md:grid-cols-12 md:items-start">
        <div className="md:col-span-4">
          <Logo />
          <p className="mt-4 max-w-[30ch] text-[0.9rem] text-muted">{ui.footer.built.replace("{name}", fullName)}</p>
        </div>

        <nav aria-label={ui.header.main} className="md:col-span-3">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-[0.92rem] md:grid-cols-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={`/${locale}${item.href}`} className="text-muted transition-colors hover:text-fg">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <ul className="flex flex-wrap gap-2 md:col-span-3">
          {socials.map((link) => (
            <li key={link.label}>
              <ExternalLink
                href={link.href}
                className="grid h-10 w-10 place-items-center rounded-full border border-line-strong text-muted transition-[color,border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-fg hover:text-fg"
              >
                {link.icon}
                <span className="sr-only">{link.label}</span>
              </ExternalLink>
            </li>
          ))}
        </ul>

        <div className="md:col-span-2 md:justify-self-end">
          <button
            type="button"
            onClick={toTop}
            className="group inline-flex items-center gap-3 text-[0.9rem] text-muted transition-colors hover:text-fg"
          >
            {ui.footer.backToTop}
            <span className="grid h-10 w-10 place-items-center rounded-full bg-accent text-on-accent transition-transform duration-300 ease-(--ease-out-expo) group-hover:-translate-y-1">
              <ArrowUp size={17} aria-hidden="true" />
            </span>
          </button>
        </div>
      </div>

      <div className="border-t border-line">
        <p className="wrap flex flex-wrap justify-between gap-2 py-6 font-mono text-[0.72rem] text-muted">
          <span>
            © {year} {fullName}. {ui.footer.rights}
          </span>
        </p>
      </div>
    </footer>
  );
}
