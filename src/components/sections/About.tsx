"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP, DESKTOP_MOTION } from "@/lib/gsap";
import { useContent } from "@/components/LocaleProvider";
import { splitAccent } from "@/components/ui/TextReveal";
import Reveal from "@/components/ui/Reveal";
import SampleTag from "@/components/ui/SampleTag";

export default function About() {
  const { about, fullName, profile, ui } = useContent();
  const root = useRef<HTMLElement>(null);
  const words = splitAccent(about.statement);

  useGSAP(
    () => {
      /* The statement lights up word by word as it is scrolled through. */
      gsap.fromTo(
        ".about-word",
        { opacity: 0.14 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.1,
          scrollTrigger: { trigger: ".about-statement", start: "top 82%", end: "bottom 45%", scrub: 0.6 },
        },
      );

      const mm = gsap.matchMedia();
      mm.add(DESKTOP_MOTION, () => {
        gsap.fromTo(
          ".about-portrait-inner",
          { yPercent: -8 },
          {
            yPercent: 8,
            ease: "none",
            scrollTrigger: { trigger: ".about-portrait", start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="about" className="relative py-24 md:py-40">
      <div className="wrap">
        <div className="label mb-10 flex items-center gap-3 text-muted md:mb-16">
          <span className="h-px w-8 bg-muted" aria-hidden="true" />
          {ui.about.label}
          <SampleTag show={about.sample} className="ml-2" />
        </div>

        <p className="about-statement max-w-[22ch] font-display text-[clamp(2rem,5.6vw,5.75rem)] leading-[1.02] font-medium tracking-[-0.04em] md:max-w-[24ch]">
          <span className="sr-only">{about.statement.replace(/\*/g, "")}</span>
          <span aria-hidden="true">
            {words.map((w, i) => (
              <span key={i} className={`about-word ${w.accent ? "accent text-accent" : ""}`}>
                {w.word}{" "}
              </span>
            ))}
          </span>
        </p>

        <div className="mt-20 grid gap-14 md:mt-32 lg:grid-cols-12 lg:gap-10">
          <div className="about-portrait relative aspect-[4/5] card overflow-hidden rounded-2xl bg-surface lg:col-span-4">
            <div className="about-portrait-inner absolute -inset-y-[10%] inset-x-0">
              {profile.portrait ? (
                <Image
                  src={profile.portrait}
                  alt={`${ui.about.portraitAlt} ${fullName}`}
                  fill
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  unoptimized={profile.portrait.includes("/media/")}
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full flex-col items-center justify-center bg-[radial-gradient(120%_80%_at_30%_20%,var(--color-surface-2),var(--color-surface))]">
                  <span className="font-display text-[clamp(8rem,22vw,16rem)] leading-none font-semibold tracking-[-0.06em] text-fg/90">
                    {profile.firstName.charAt(0)}
                    <span className="accent text-accent">.</span>
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <Reveal stagger={0.1} className="max-w-[62ch] space-y-6 text-lg leading-relaxed text-fg/85 md:text-xl">
              {about.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Reveal>

            {about.philosophy.length > 0 && (
              <>
                <h3 className="label mt-16 mb-6 text-muted">{ui.about.how}</h3>
                <Reveal as="ul" stagger={0.1} className="border-t border-line">
                  {about.philosophy.map((item) => (
                    <li key={item.title} className="grid gap-2 border-b border-line py-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-10">
                      <h4 className="font-display text-2xl font-medium tracking-tight">{item.title}</h4>
                      <p className="text-muted">{item.text}</p>
                    </li>
                  ))}
                </Reveal>
              </>
            )}

            <div className="mt-14 grid gap-10 sm:grid-cols-2">
              {[
                { title: ui.about.interests, items: about.interests },
                { title: ui.about.softSkills, items: about.softSkills },
              ].map((group) => (
                <div key={group.title}>
                  <h3 className="label mb-5 text-muted">{group.title}</h3>
                  <Reveal as="ul" stagger={0.05} y={16} className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-line px-4 py-2 text-sm transition-colors duration-300 hover:border-accent hover:text-accent"
                      >
                        {item}
                      </li>
                    ))}
                  </Reveal>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
