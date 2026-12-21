"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/site";
import { useContent } from "@/components/LocaleProvider";
import { buttonClass, ButtonIcon, ExternalLink } from "@/components/ui/Button";
import { GithubIcon } from "@/components/ui/icons";
import { EASE } from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";
import OrvexDemo from "@/components/OrvexDemo";

const hostname = (url: string) => {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
};

/** Screenshot in a slim browser frame. One picture per theme when a light version exists. */
function Preview({ project, featured }: { project: Project; featured: boolean }) {
  const { ui } = useContent();
  const alt = ui.projects.preview.replace("{name}", project.name);
  const sizes = featured ? "(min-width: 1024px) 60vw, 100vw" : "(min-width: 768px) 50vw, 100vw";
  const cover = project.cover;
  const light = cover?.type === "image" && cover.srcLight && cover.srcLight !== cover.src ? cover.srcLight : null;
  const host = hostname(project.live);

  const frame = (
    <div
      className="card group/frame relative overflow-hidden rounded-2xl bg-bg-2"
      onPointerMove={(event) => {
        const box = event.currentTarget.getBoundingClientRect();
        event.currentTarget.style.setProperty("--mx", `${event.clientX - box.left}px`);
        event.currentTarget.style.setProperty("--my", `${event.clientY - box.top}px`);
      }}
    >
      {/* Soft light under the mouse, as on a sheet of glass */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-300 group-hover/frame:opacity-100"
        style={{ background: "radial-gradient(340px circle at var(--mx, 50%) var(--my, -60%), rgb(255 255 255 / 0.16), transparent 62%)" }}
      />
      {/* "Open" badge that pops in on hover, only when there is somewhere to go */}
      {project.live && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-14 right-4 z-30 grid h-11 w-11 scale-75 place-items-center rounded-full bg-accent text-on-accent opacity-0 shadow-[0_10px_24px_-8px_rgb(0_0_0/0.6)] transition-[opacity,transform] duration-[400ms] ease-[cubic-bezier(0.2,0.9,0.3,1.4)] group-hover/frame:scale-100 group-hover/frame:opacity-100"
        >
          <ArrowUpRight size={20} />
        </span>
      )}
      <div className="flex items-center gap-3 border-b border-line px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-line-strong" />
          <span className="h-2 w-2 rounded-full bg-line-strong" />
          <span className="h-2 w-2 rounded-full bg-line-strong" />
        </span>
        <span className="min-w-0 flex-1 truncate rounded-md bg-bg px-3 py-1 font-mono text-[0.68rem] text-muted">{host || project.name}</span>
      </div>
      <div className={`relative overflow-hidden ${featured ? "aspect-[16/10]" : "aspect-[16/11]"}`}>
        {project.slug === "orvex" ? (
          <OrvexDemo />
        ) : cover?.type === "video" ? (
          <video src={cover.src} autoPlay muted loop playsInline aria-label={alt} className="h-full w-full object-cover" />
        ) : cover?.type === "image" ? (
          [
            { src: cover.src, theme: light ? "cover-on-dark" : "" },
            ...(light ? [{ src: light, theme: "cover-on-light" }] : []),
          ].map((image) => (
            <Image
              key={image.src}
              src={image.src}
              alt={alt}
              fill
              sizes={sizes}
              unoptimized={image.src.includes("/media/")}
              className={`object-cover object-top transition-transform duration-[1.2s] ease-(--ease-out-expo) group-hover/frame:scale-[1.03] ${image.theme}`}
            />
          ))
        ) : (
          <div
            className="h-full w-full"
            style={{ background: `radial-gradient(circle at 30% 30%, ${project.tone}, transparent 70%), var(--bg-2)` }}
            aria-hidden="true"
          />
        )}
      </div>
    </div>
  );

  return project.live ? (
    <ExternalLink href={project.live} tabIndex={-1} aria-hidden="true" className="block">
      {frame}
    </ExternalLink>
  ) : (
    frame
  );
}

function ProjectCard({ project, index, featured }: { project: Project; index: number; featured: boolean }) {
  const { ui } = useContent();

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.9, ease: EASE, delay: featured ? 0 : (index % 2) * 0.1 }}
      className={`group grid min-w-0 grid-cols-1 gap-7 ${featured ? "md:col-span-2 lg:grid-cols-12 lg:items-center lg:gap-12" : ""}`}
    >
      <motion.div
        initial={{ clipPath: "inset(18% 10% 18% 10% round 28px)", scale: 0.94 }}
        whileInView={{ clipPath: "inset(0% 0% 0% 0% round 16px)", scale: 1 }}
        viewport={{ once: true, margin: "0px 0px -15% 0px" }}
        transition={{ duration: 1.3, ease: EASE }}
        className={`min-w-0 ${featured ? "lg:col-span-7" : ""}`}
      >
        <Preview project={project} featured={featured} />
      </motion.div>

      <div className={`min-w-0 ${featured ? "lg:col-span-5" : ""}`}>
        <p className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="text-accent-ink">{String(index + 1).padStart(2, "0")}</span>
          <span>{project.type}</span>
          {project.year && (
            <>
              <span aria-hidden="true">·</span>
              <span>{project.year}</span>
            </>
          )}
        </p>
        <h3 className={`mt-3 font-semibold tracking-[-0.04em] ${featured ? "text-[clamp(2rem,3.6vw,3rem)] leading-[1.05]" : "text-[1.75rem] leading-tight"}`}>
          {project.name}
        </h3>
        <p className="mt-3 max-w-[52ch] text-pretty text-muted">{project.description}</p>

        {project.role && (
          <p className="mt-4 text-[0.9rem]">
            <span className="text-muted">{ui.projects.role}: </span>
            {project.role}
          </p>
        )}

        <ul className="mt-5 flex flex-wrap gap-1.5">
          {project.tech.map((tech) => (
            <li key={tech} className="rounded-md border border-line px-2 py-1 font-mono text-[0.7rem] text-muted">
              {tech}
            </li>
          ))}
        </ul>

        {(project.live || project.github) && (
          <div className="mt-7 flex flex-wrap gap-3">
            {project.live && (
              <ExternalLink href={project.live} className={buttonClass("primary", "px-5 py-3 text-[0.9rem]")}>
                {ui.projects.live}
                <ButtonIcon>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </ButtonIcon>
                <span className="sr-only">: {project.name}</span>
              </ExternalLink>
            )}
            {project.github && (
              <ExternalLink href={project.github} className={buttonClass("ghost", "px-5 py-3 text-[0.9rem]")}>
                <GithubIcon size={15} />
                {ui.projects.code}
                <span className="sr-only">: {project.name}</span>
              </ExternalLink>
            )}
          </div>
        )}
      </div>
    </motion.article>
  );
}

/** Compact row for early, smaller work: name, one line, tech and a link. */
function SmallProject({ project }: { project: Project }) {
  const { ui } = useContent();
  const host = hostname(project.live);

  return (
    <li className="grid gap-3 border-t border-line py-6 md:grid-cols-12 md:items-baseline md:gap-8">
      <div className="md:col-span-4">
        <h4 className="text-[1.2rem] font-semibold tracking-[-0.03em]">{project.name}</h4>
        <p className="eyebrow mt-1">
          {project.type}
          {project.year && ` · ${project.year}`}
        </p>
      </div>
      <p className="text-pretty text-muted md:col-span-5">{project.description}</p>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 md:col-span-3 md:justify-end">
        <span className="font-mono text-[0.7rem] text-muted">{project.tech.join(" · ")}</span>
        {project.live && (
          <ExternalLink href={project.live} className="inline-flex items-center gap-1 text-[0.9rem] text-accent-ink hover:underline">
            {host || ui.projects.live}
            <ArrowUpRight size={14} aria-hidden="true" />
            <span className="sr-only">: {project.name}</span>
          </ExternalLink>
        )}
      </div>
    </li>
  );
}

export default function Projects() {
  const { projects: all, ui } = useContent();
  const projects = all.filter((project) => !project.small);
  const small = all.filter((project) => project.small);

  return (
    <section id="projects" aria-labelledby="projects-title" className="section">
      <div className="wrap">
        <SectionHeader id="projects-title" index="03" label={ui.projects.label} title={ui.projects.title} text={ui.projects.text} />

        <div className="grid grid-cols-1 gap-x-8 gap-y-20 md:grid-cols-2 md:gap-y-24">
          {projects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} featured={i === 0} />
          ))}
        </div>

        {small.length > 0 && (
          <div className="mt-24">
            <h3 className="text-[1.5rem] font-semibold tracking-[-0.03em]">{ui.projects.small}</h3>
            <p className="mt-2 text-muted">{ui.projects.smallText}</p>
            <ul className="mt-8 border-b border-line">
              {small.map((project) => (
                <SmallProject key={project.slug} project={project} />
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
