"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowDownRight, Globe } from "lucide-react";
import { gsap, ScrollTrigger, useGSAP, DESKTOP_MOTION, prefersReducedMotion } from "@/lib/gsap";
import { useShell } from "@/components/AppShell";
import HeroField from "@/components/HeroField";
import { useContent } from "@/components/LocaleProvider";
import Magnetic from "@/components/ui/Magnetic";
import Reveal from "@/components/ui/Reveal";
import TransitionLink from "@/components/ui/TransitionLink";

export default function Hero() {
  const { ready } = useShell();
  const { fullName, profile, ui } = useContent();
  const root = useRef<HTMLDivElement>(null);
  const started = useRef(false);
  const photo = Boolean(profile.portrait);

  // "Farg‘ona viloyati, O‘zbekiston" → two short lines in the location tag.
  const [place, ...rest] = profile.location.split(",").map((part) => part.trim());
  const titleWords = profile.title.split(" ");

  /* Entrance, held back until the loading curtain starts to lift. */
  useGSAP(
    () => {
      const fades = gsap.utils.toArray<HTMLElement>(".hero-fade");
      if (!ready) {
        gsap.set(fades, { opacity: 0, y: 40 });
        gsap.set(".hero-bg", { scale: 1.12, opacity: 0 });
        gsap.set(".hero-tag", { xPercent: -110 });
        return;
      }
      if (started.current) return;
      started.current = true;
      gsap
        .timeline({ delay: 0.2 })
        .to(".hero-bg", { scale: 1, opacity: 1, duration: 1.8, ease: "expo.out" }, 0)
        .to(".hero-tag", { xPercent: 0, duration: 1.3, ease: "expo.out" }, 0.25)
        .to(fades, { opacity: 1, y: 0, duration: 1.2, ease: "expo.out", stagger: 0.1 }, 0.2);
    },
    { scope: root, dependencies: [ready] },
  );

  /* The name drifts sideways forever and turns around with the scroll direction. */
  useGSAP(
    () => {
      const track = root.current?.querySelector<HTMLElement>(".hero-track");
      if (!track || prefersReducedMotion()) return;

      let x = 0;
      let direction = -1;
      const tick = () => {
        x += 0.035 * direction * gsap.ticker.deltaRatio();
        if (x <= -50) x += 50;
        if (x > 0) x -= 50;
        gsap.set(track, { xPercent: x });
      };
      gsap.ticker.add(tick);

      const turn = ScrollTrigger.create({
        trigger: document.documentElement,
        start: 0,
        end: "max",
        onUpdate: (self) => {
          direction = self.direction === 1 ? -1 : 1;
        },
      });
      // A little extra travel while the hero scrolls out.
      gsap.to(".hero-marquee", {
        x: -260,
        ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.4 },
      });

      const mm = gsap.matchMedia();
      mm.add(DESKTOP_MOTION, () => {
        const scrollTrigger = { trigger: ".hero", start: "top top", end: "bottom top", scrub: true };
        gsap.to(".hero-bg-inner", { yPercent: 16, ease: "none", scrollTrigger });
        gsap.to(".intro-button", {
          y: -90,
          ease: "none",
          scrollTrigger: { trigger: ".intro", start: "top bottom", end: "bottom top", scrub: true },
        });
      });

      return () => {
        gsap.ticker.remove(tick);
        turn.kill();
      };
    },
    { scope: root },
  );

  const name = (
    <span className="flex shrink-0 items-center">
      {[0, 1].map((i) => (
        <span key={i} className="flex items-center pr-[0.3em]">
          {fullName}
          <span className="pl-[0.3em]">—</span>
        </span>
      ))}
    </span>
  );

  return (
    <div ref={root}>
      <section
        id="top"
        className={`hero relative h-svh min-h-[34rem] overflow-hidden ${photo ? "bg-black text-white" : "bg-surface-2 text-fg"}`}
      >
        <h1 className="sr-only">
          {fullName}, {profile.title}
        </h1>

        <div className="hero-bg absolute inset-0">
          <div className="hero-bg-inner absolute inset-0">
            {photo ? (
              <>
                {/* A soft, blurred copy fills the screen; the sharp picture stands in the middle at full height. */}
                <Image
                  src={profile.portrait}
                  alt=""
                  fill
                  priority
                  sizes="100vw"
                  unoptimized={profile.portrait.includes("/media/")}
                  className="scale-110 object-cover object-top md:blur-2xl md:brightness-[0.55]"
                />
                <Image
                  src={profile.portrait}
                  alt=""
                  fill
                  priority
                  sizes="(min-width: 768px) 70vw, 1px"
                  unoptimized={profile.portrait.includes("/media/")}
                  className="hidden object-contain object-bottom [mask-image:linear-gradient(to_right,transparent_24%,#000_38%,#000_62%,transparent_76%)] md:block"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/15 to-black/35" />
              </>
            ) : (
              <HeroField />
            )}
          </div>
        </div>

        {/* Location tag, attached to the left edge */}
        <div className={`hero-tag absolute left-0 md:top-[44%] ${photo ? "top-[57%]" : "top-[26%]"}`}>
          <div className="inverse flex items-center gap-5 rounded-r-full bg-bg py-3 pr-3 pl-5 text-fg shadow-[0_20px_40px_-24px_rgb(0_0_0/0.6)] md:gap-8 md:py-4 md:pr-4 md:pl-10 xl:pl-16">
            <p className="text-sm leading-snug md:text-[1.0625rem]">
              <span className="block text-muted">{ui.hero.basedIn}</span>
              <span className="block">{place}</span>
              {rest.length > 0 && <span className="block">{rest.join(", ")}</span>}
            </p>
            <span className="grid h-12 w-12 place-items-center rounded-full bg-surface-2 md:h-[4.5rem] md:w-[4.5rem]" aria-hidden="true">
              <Globe className="globe-spin h-6 w-6 md:h-8 md:w-8" strokeWidth={1.25} />
            </span>
          </div>
        </div>

        {/* Role, top right on large screens */}
        <div className="hero-fade absolute right-5 bottom-[calc(clamp(5rem,19vw,19rem)+7.5rem)] text-right md:top-[36%] md:right-[9%] md:bottom-auto md:text-left xl:right-[12%]">
          <ArrowDownRight className="mb-4 ml-auto h-6 w-6 md:mb-16 md:ml-0 md:h-7 md:w-7" strokeWidth={1.5} aria-hidden="true" />
          <p className="text-[clamp(1.35rem,2.3vw,2.4rem)] leading-[1.25]">
            {titleWords.map((w, i) => (
              <span key={i} className="block">
                {w}
              </span>
            ))}
          </p>
        </div>

        {/* The name, running along the bottom */}
        <div className="hero-fade absolute inset-x-0 bottom-[4vh] md:bottom-[2vh]" aria-hidden="true">
          <div className="hero-marquee">
            <div className="hero-track keep-latin flex w-max font-display text-[clamp(5rem,19vw,19rem)] leading-[1.1] font-medium tracking-[-0.04em] whitespace-nowrap will-change-transform">
              {name}
              {name}
            </div>
          </div>
        </div>
      </section>

      {/* Short introduction with the round button */}
      <section className="intro wrap py-24 md:py-40">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-7 lg:col-start-2">
            <p className="text-[clamp(1.6rem,2.9vw,2.75rem)] leading-[1.25] tracking-[-0.02em]">{profile.intro}</p>
          </Reveal>
          <div className="lg:col-span-3 lg:col-start-10">
            <Reveal delay={0.1}>
              <p className="flex items-center gap-3 text-fg/80">
                {profile.available ? (
                  <span className="pulse-dot shrink-0" aria-hidden="true" />
                ) : (
                  <span className="h-2 w-2 shrink-0 rounded-full bg-muted" aria-hidden="true" />
                )}
                {profile.available ? profile.availabilityText : ui.hero.unavailable}
              </p>
            </Reveal>
            <div className="intro-button mt-10 md:mt-16">
              <Magnetic strength={0.45}>
                <TransitionLink
                  href="/#about"
                  className="fill-btn inverse grid h-36 w-36 place-items-center rounded-full bg-bg text-center text-fg md:h-44 md:w-44"
                >
                  <span className="px-4 text-[1.0625rem] leading-tight">{ui.about.label}</span>
                </TransitionLink>
              </Magnetic>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
