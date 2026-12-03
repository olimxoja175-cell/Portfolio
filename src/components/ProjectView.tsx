"use client";

import { useRef } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/site";
import { gsap, useGSAP, DESKTOP_MOTION } from "@/lib/gsap";
import { useContent } from "@/components/LocaleProvider";
import Magnetic from "@/components/ui/Magnetic";
import Reveal from "@/components/ui/Reveal";
import SampleTag from "@/components/ui/SampleTag";
import TextReveal from "@/components/ui/TextReveal";
import TransitionLink from "@/components/ui/TransitionLink";

type Props = {
  project: Project;
  index: number;
  next: Project;
  cover: React.ReactNode;
  nextCover: React.ReactNode;
};

export default function ProjectView({ project, next, cover, nextCover }: Props) {
  const { ui } = useContent();
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap
        .timeline({ delay: 0.55 })
        .from(".pv-word", { yPercent: 120, duration: 1.3, ease: "expo.out", stagger: 0.08 })
        .from(".pv-fade", { opacity: 0, y: 24, duration: 1, ease: "expo.out", stagger: 0.07 }, 0.3)
        .from(".pv-cover", { clipPath: "inset(100% 0% 0% 0%)", duration: 1.5, ease: "expo.inOut" }, 0.2);

      const mm = gsap.matchMedia();
      mm.add(DESKTOP_MOTION, () => {
        gsap.fromTo(
          ".pv-cover-inner",
          { yPercent: -7 },
          { yPercent: 7, ease: "none", scrollTrigger: { trigger: ".pv-cover", start: "top bottom", end: "bottom top", scrub: true } },
        );
      });
    },
    { scope: root },
  );

  const meta = [
    { label: ui.work.role, value: project.role },
    { label: ui.work.type, value: project.type },
    { label: ui.work.year, value: project.year },
  ].filter((item) => item.value);

  return (
    <article ref={root}>
      <header className="wrap pt-32 md:pt-44">
        <TransitionLink href="/#work" label={ui.nav.work} className="pv-fade label group inline-flex items-center gap-3 text-muted hover:text-fg">
          <ArrowLeft size={14} aria-hidden="true" className="transition-transform duration-500 ease-(--ease-out-expo) group-hover:-translate-x-1" />
          {ui.work.all}
        </TransitionLink>

        <h1 className="mt-8 font-display text-[clamp(3.25rem,12vw,13rem)] leading-[0.86] font-semibold tracking-[-0.055em]">
          <span className="sr-only">{project.name}</span>
          <span aria-hidden="true">
            {project.name.split(" ").map((word, i) => (
              <span key={i}>
                <span className="tr-mask">
                  <span className="pv-word tr-word">{word}</span>
                </span>{" "}
              </span>
            ))}
          </span>
        </h1>

        <div className="mt-10 grid gap-8 border-t border-line pt-6 md:mt-14 md:grid-cols-12">
          <dl className="grid grid-cols-3 gap-6 md:col-span-6">
            {meta.map((m) => (
              <div key={m.label} className="pv-fade">
                <dt className="label mb-1.5 text-muted">{m.label}</dt>
                <dd>{m.value}</dd>
              </div>
            ))}
          </dl>
          <div className="pv-fade flex flex-wrap items-center gap-3 md:col-span-6 md:justify-end">
            <SampleTag show={project.sample} />
            {project.live && (
              <Magnetic>
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-medium text-bg transition-colors duration-300 hover:bg-fg"
                >
                  {ui.work.live}
                  <ArrowUpRight size={16} aria-hidden="true" className="transition-transform duration-500 ease-(--ease-out-expo) group-hover:rotate-45" />
                </a>
              </Magnetic>
            )}
            {project.github && (
              <Magnetic>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 font-medium transition-colors duration-300 hover:bg-fg hover:text-bg"
                >
                  GitHub
                  <ArrowUpRight size={16} aria-hidden="true" className="transition-transform duration-500 ease-(--ease-out-expo) group-hover:rotate-45" />
                </a>
              </Magnetic>
            )}
          </div>
        </div>
      </header>

      <div className="wrap mt-12 md:mt-16">
        <div className="pv-cover relative aspect-[4/3] overflow-hidden rounded-2xl bg-surface md:aspect-[16/9]">
          <div className="pv-cover-inner absolute inset-x-0 -inset-y-[8%]">{cover}</div>
        </div>
      </div>

      <div className="wrap grid gap-16 py-24 md:py-36 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <h2 className="label mb-8 flex items-center gap-3 text-muted">
            <span className="h-px w-8 bg-muted" aria-hidden="true" />
            {ui.work.about}
          </h2>
          <TextReveal
            text={project.description}
            className="font-display text-[clamp(1.75rem,3.6vw,3.25rem)] leading-[1.08] font-medium tracking-[-0.035em]"
          />
          <Reveal stagger={0.1} className="mt-10 max-w-[62ch] space-y-6 text-lg leading-relaxed text-fg/85 md:text-xl">
            {project.story.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>
        </div>

        <div className="lg:col-span-4 lg:col-start-9">
          <h2 className="label mb-6 text-accent">{ui.work.features}</h2>
          <Reveal as="ul" stagger={0.08} className="border-t border-line">
            {project.features.map((f) => (
              <li key={f} className="flex gap-4 border-b border-line py-4">
                <span className="mt-[0.7em] h-px w-4 shrink-0 bg-accent" aria-hidden="true" />
                {f}
              </li>
            ))}
          </Reveal>

          <h2 className="label mt-12 mb-5 text-muted">{ui.work.technologies}</h2>
          <Reveal as="ul" stagger={0.05} y={16} className="flex flex-wrap gap-2">
            {project.tech.map((t, k) => (
              <li key={`${t}-${k}`} className="rounded-full border border-line px-4 py-2 text-sm">
                {t}
              </li>
            ))}
          </Reveal>
        </div>
      </div>

      <TransitionLink
        href={`/work/${next.slug}`}
        label={next.name}
        data-cursor={ui.work.nextCursor}
        className="group relative block overflow-hidden rounded-t-[2rem] bg-surface md:rounded-t-[3.5rem]"
      >
        <div className="absolute inset-0 opacity-25 transition-[opacity,transform] duration-[1.2s] ease-(--ease-out-expo) group-hover:scale-105 group-hover:opacity-50">
          {nextCover}
        </div>
        <div className="wrap relative flex flex-col gap-6 py-24 md:py-40">
          <span className="label text-muted">{ui.work.next}</span>
          <span className="flex items-center justify-between gap-8">
            <span className="font-display text-[clamp(3rem,11vw,11rem)] leading-[0.9] font-semibold tracking-[-0.055em]">{next.name}</span>
            <ArrowRight
              aria-hidden="true"
              className="h-10 w-10 shrink-0 transition-transform duration-700 ease-(--ease-out-expo) group-hover:translate-x-3 md:h-20 md:w-20"
            />
          </span>
        </div>
      </TransitionLink>
    </article>
  );
}
