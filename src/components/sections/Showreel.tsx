"use client";

import { useRef } from "react";
import { useContent } from "@/components/LocaleProvider";
import { gsap, useGSAP } from "@/lib/gsap";
import ProjectCover from "@/components/ProjectCover";

/**
 * Two rows of project pictures that slide in opposite directions as the page
 * scrolls, ending in the curved edge that reveals the contact section.
 */
export default function Showreel() {
  const { projects } = useContent();
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const scrollTrigger = { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true };
      gsap.fromTo(".reel-a", { xPercent: -12 }, { xPercent: 0, ease: "none", scrollTrigger });
      gsap.fromTo(".reel-b", { xPercent: 0 }, { xPercent: -12, ease: "none", scrollTrigger });
      gsap.fromTo(
        ".reel-curve",
        { height: "16vh" },
        { height: 0, ease: "none", scrollTrigger: { trigger: root.current, start: "bottom bottom", end: "bottom 35%", scrub: true } },
      );
    },
    { scope: root },
  );

  if (projects.length === 0) return null;

  // Enough tiles to overflow the screen on both sides, whatever the number of projects.
  const tiles = Array.from({ length: 5 }, (_, i) => i);
  const row = (offset: number) =>
    tiles.map((i) => {
      const index = (i + offset) % projects.length;
      return (
        <div key={i} className="relative aspect-[4/3] w-[42vw] shrink-0 overflow-hidden rounded-lg bg-surface md:w-[26vw]">
          <ProjectCover project={projects[index]} index={index} sizes="(min-width: 768px) 26vw, 42vw" />
        </div>
      );
    });

  return (
    <section ref={root} aria-hidden="true" className="relative z-10 bg-bg pt-10 pb-24 md:pb-40">
      <div className="overflow-hidden">
        <div className="reel-a ml-[-18vw] flex w-max gap-4 md:gap-8">{row(0)}</div>
        <div className="reel-b mt-4 ml-[-6vw] flex w-max gap-4 md:mt-8 md:gap-8">{row(1)}</div>
      </div>

      {/* The page's lower edge bulges over the contact section and flattens while scrolling. */}
      <div className="reel-curve pointer-events-none absolute inset-x-0 top-full h-[16vh] overflow-hidden">
        <div className="absolute -inset-x-[10%] bottom-0 h-[250%] rounded-[0_0_50%_50%/0_0_100%_100%] bg-bg shadow-[0_40px_60px_rgb(0_0_0/0.35)]" />
      </div>
    </section>
  );
}
