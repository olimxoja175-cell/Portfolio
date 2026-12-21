"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useContent } from "@/components/LocaleProvider";
import { splitAccent } from "@/components/ui/Accent";
import { buttonClass, ButtonIcon, ExternalLink } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Effects";
import { EASE } from "@/components/ui/Reveal";

/** Time in the developer's own time zone, ticking each minute. Empty until mounted. */
function useLocalTime(timeZone: string) {
  const [time, setTime] = useState("");
  useEffect(() => {
    const format = () =>
      setTime(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone, timeZoneName: "shortOffset" }).format(new Date()));
    format();
    const timer = window.setInterval(format, 15_000);
    return () => window.clearInterval(timer);
  }, [timeZone]);
  return time;
}

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, ease: EASE, delay },
});

export default function Hero() {
  const { profile, experience, fullName, ui, locale } = useContent();
  const time = useLocalTime(profile.timeZone);
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const glowY = useTransform(scrollY, [0, 800], [0, reduce ? 0 : 160]);

  // Headline split into words, keeping which ones carry the accent.
  const words = splitAccent(ui.hero.headline).flatMap((part) =>
    part.text.split(/\s+/).filter(Boolean).map((word) => ({ word, accent: part.accent })),
  );
  const current = experience[0];

  const meta = [
    { label: ui.hero.location, value: profile.location },
    { label: ui.hero.localTime, value: time || "—" },
    ...(current
      ? [
          {
            label: ui.hero.now,
            value: (
              <>
                {current.role} @{" "}
                {current.website ? (
                  <ExternalLink href={current.website} className="text-accent-ink underline decoration-accent/40 underline-offset-4 transition-colors hover:decoration-accent">
                    {current.company}
                  </ExternalLink>
                ) : (
                  current.company
                )}
              </>
            ),
          },
        ]
      : []),
  ];

  return (
    <section aria-labelledby="hero-title" className="relative isolate flex min-h-svh flex-col overflow-hidden pt-28 pb-10 md:pt-36">
      {/* Background: faint grid, a slow lime glow, one thin orbit line */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_60%_35%,black,transparent)]" />
        <motion.div style={{ y: glowY }} className="absolute -top-40 right-[-10%] h-[38rem] w-[38rem] md:right-[5%]">
          <motion.div
            className="h-full w-full rounded-full bg-[radial-gradient(circle,var(--glow),transparent_65%)]"
            animate={reduce ? undefined : { scale: [1, 1.12, 1], x: [0, -30, 0] }}
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
        <motion.svg
          viewBox="0 0 600 600"
          className="absolute top-[12%] right-[-18rem] h-[42rem] w-[42rem] text-line-strong md:right-[-8rem]"
          initial={{ opacity: 0, rotate: -20 }}
          animate={{ opacity: 1, rotate: 0 }}
          transition={{ duration: 2, ease: EASE, delay: 0.4 }}
        >
          <circle cx="300" cy="300" r="240" fill="none" stroke="currentColor" strokeWidth="1" />
          <circle cx="300" cy="300" r="170" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 8" />
          <motion.g
            style={{ originX: "300px", originY: "300px" }}
            animate={reduce ? undefined : { rotate: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          >
            <circle cx="540" cy="300" r="5" className="fill-accent" />
          </motion.g>
        </motion.svg>
      </div>

      <div className="wrap flex flex-1 flex-col">
        <motion.div {...rise(0.15)} className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2.5 rounded-full border border-line-strong bg-bg-2/60 py-1.5 pr-4 pl-3 text-[0.8rem] backdrop-blur">
            <span className="relative flex h-2 w-2">
              {profile.available && <span className="absolute inset-0 animate-ping rounded-full bg-accent opacity-70" />}
              <span className={`relative h-2 w-2 rounded-full ${profile.available ? "bg-accent" : "bg-muted"}`} />
            </span>
            {profile.available ? profile.availabilityText : ui.hero.unavailable}
          </span>
        </motion.div>

        <div className="mt-10 md:mt-14">
          <motion.p {...rise(0.25)} className="eyebrow">
            {ui.hero.hello} <span className="text-fg">{fullName}</span> — {profile.title}
          </motion.p>

          <h1
            id="hero-title"
            className="mt-6 max-w-[15ch] text-[clamp(2.9rem,8.4vw,7.4rem)] leading-[0.98] font-semibold tracking-[-0.055em] text-balance"
          >
            {words.map(({ word, accent }, i) => (
              <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                <motion.span
                  className={`inline-block ${accent ? "text-accent-ink" : ""}`}
                  initial={{ y: "105%", rotate: 4, opacity: 0, filter: "blur(10px)" }}
                  animate={{ y: 0, rotate: 0, opacity: 1, filter: "blur(0px)" }}
                  transition={{ duration: 1.1, ease: EASE, delay: 0.35 + i * 0.08 }}
                >
                  {word}
                </motion.span>
                {i < words.length - 1 && " "}
              </span>
            ))}
          </h1>
        </div>

        <div className="mt-auto grid gap-10 pt-14 md:grid-cols-12 md:items-end md:gap-8">
          <motion.div {...rise(0.8)} className="md:col-span-6">
            <p className="max-w-[46ch] text-[1.075rem] leading-relaxed text-pretty text-muted md:text-lg">{profile.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Magnetic>
                <Link href={`/${locale}#projects`} className={buttonClass("primary")}>
                  {ui.hero.explore}
                  <ButtonIcon direction="down">
                    <ArrowDown size={17} aria-hidden="true" />
                  </ButtonIcon>
                </Link>
              </Magnetic>
              <Magnetic>
                <Link href={`/${locale}#contact`} className={buttonClass("ghost")}>
                  {ui.hero.contact}
                  <ButtonIcon>
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </ButtonIcon>
                </Link>
              </Magnetic>
            </div>
          </motion.div>

          <motion.dl {...rise(0.95)} className="grid gap-x-8 gap-y-5 sm:grid-cols-3 md:col-span-6 md:col-start-7 md:grid-cols-1 lg:grid-cols-3">
            {meta.map((item) => (
              <div key={item.label} className="border-t border-line pt-4">
                <dt className="eyebrow text-[0.68rem]">{item.label}</dt>
                <dd className="mt-1.5 text-[0.95rem] tabular-nums" suppressHydrationWarning>
                  {item.value}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div {...rise(1.2)} className="mt-12 hidden items-center gap-3 md:flex" aria-hidden="true">
          <span className="relative h-10 w-px overflow-hidden bg-line-strong">
            <motion.span
              className="absolute inset-x-0 top-0 h-4 bg-accent"
              animate={reduce ? undefined : { y: [-16, 40] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            />
          </span>
          <span className="eyebrow text-[0.68rem]">{ui.hero.scroll}</span>
        </motion.div>
      </div>
    </section>
  );
}
