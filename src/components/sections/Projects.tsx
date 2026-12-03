"use client";

import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/site";
import { useContent } from "@/components/LocaleProvider";
import { gsap, useGSAP, DESKTOP_MOTION } from "@/lib/gsap";
import ProjectCover from "@/components/ProjectCover";
import SampleTag from "@/components/ui/SampleTag";
import SectionHeading from "@/components/ui/SectionHeading";
import TransitionLink from "@/components/ui/TransitionLink";

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { ui } = useContent();
  const frame = useRef<HTMLDivElement>(null);
  const art = useRef<HTMLDivElement>(null);

  /* Tilt the frame toward the pointer and slide the artwork the other way. */
  const onMove = (e: React.MouseEvent) => {
    if (!frame.current || !window.matchMedia(DESKTOP_MOTION).matches) return;
    const r = frame.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    gsap.to(frame.current, { rotateY: px * 5, rotateX: -py * 5, duration: 0.8, ease: "power3.out" });
    gsap.to(art.current, { x: -px * 22, y: -py * 22, duration: 0.8, ease: "power3.out" });
  };
  const onLeave = () => {
    gsap.to(frame.current, { rotateY: 0, rotateX: 0, duration: 1.1, ease: "elastic.out(1, 0.6)" });
    gsap.to(art.current, { x: 0, y: 0, duration: 1.1, ease: "power3.out" });
  };

  return (
    <article className="project-card">
      <TransitionLink
        href={`/work/${project.slug}`}
        label={project.name}
        data-cursor={ui.work.open}
        className="group block"
        onMouseMove={onMove}
        onMouseLeave={onLeave}
      >
        <div className="[perspective:1200px]">
          <div ref={frame} className="project-frame relative aspect-[4/3] overflow-hidden card rounded-2xl bg-surface will-change-transform">
            <div
              ref={art}
              className="absolute -inset-6 transition-transform duration-[1.2s] ease-(--ease-out-expo) group-hover:scale-[1.06]"
            >
              <ProjectCover project={project} index={index} />
            </div>
            <div className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-between bg-accent px-5 py-3.5 text-bg transition-transform duration-500 ease-(--ease-out-expo) group-hover:translate-y-0 group-focus-visible:translate-y-0">
              <span className="label">{ui.work.view}</span>
              <ArrowUpRight size={18} aria-hidden="true" />
            </div>
          </div>
        </div>

        <div className="mt-5 flex items-start justify-between gap-6">
          <div>
            <h3 className="font-display text-[clamp(1.75rem,3vw,2.75rem)] leading-none font-semibold tracking-[-0.04em]">
              {project.name}
            </h3>
            <p className="mt-2 max-w-[42ch] text-fg/65">{project.description}</p>
          </div>
          <div className="label shrink-0 pt-2 text-right text-fg/60">
            <p>{project.type}</p>
            {project.year && <p className="mt-1">{project.year}</p>}
          </div>
        </div>
        <ul className="mt-4 flex flex-wrap items-center gap-2">
          {project.tech.map((t, k) => (
            <li key={`${t}-${k}`} className="rounded-full border border-line px-3 py-1 text-sm text-fg/75">
              {t}
            </li>
          ))}
          {project.sample && (
            <li>
              <SampleTag show className="border-fg/40 text-fg/70" />
            </li>
          )}
        </ul>
      </TransitionLink>
    </article>
  );
}

export default function Projects() {
  const { projects, ui } = useContent();
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      /* The panel opens from an inset, rounded card to the full width. */
      gsap.fromTo(
        ".work-panel",
        { clipPath: "inset(0% 5% 0% 5% round 40px)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 0px)",
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "top 25%", scrub: true },
        },
      );

      gsap.utils.toArray<HTMLElement>(".project-frame").forEach((frame) => {
        gsap.from(frame, {
          clipPath: "inset(100% 0% 0% 0%)",
          duration: 1.4,
          ease: "expo.inOut",
          scrollTrigger: { trigger: frame, start: "top 90%", once: true },
        });
      });

      /* The two columns drift at different speeds. */
      const mm = gsap.matchMedia();
      mm.add(DESKTOP_MOTION, () => {
        gsap.fromTo(
          ".work-col-b",
          { y: 60 },
          { y: -90, ease: "none", scrollTrigger: { trigger: ".work-grid", start: "top bottom", end: "bottom top", scrub: true } },
        );
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="work" className="relative">
      <div className="work-panel bg-surface py-24 text-fg md:py-40">
        <div className="wrap">
          <SectionHeading title={ui.work.title} label={ui.work.count.replace("{n}", String(projects.length))} />

          {/* One column on small screens; two offset columns from lg up */}
          <div className="work-grid grid gap-16 lg:grid-cols-2 lg:gap-x-14 lg:gap-y-28 lg:pb-24 xl:gap-x-24">
            {projects.map((p, i) => (
              <div key={p.slug} className={i % 2 === 1 ? "work-col-b lg:mt-40" : ""}>
                <ProjectCard project={p} index={i} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
