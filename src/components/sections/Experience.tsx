"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Award, Briefcase, GraduationCap, Trophy, type LucideIcon } from "lucide-react";
import { useContent } from "@/components/LocaleProvider";
import { ExternalLink } from "@/components/ui/Button";
import { EASE } from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";

type Kind = "work" | "education" | "certificate" | "achievement";

type Entry = {
  kind: Kind;
  period: string;
  title: string;
  place?: string;
  summary?: string;
  lists: { title: string; items: string[] }[];
  tech: string[];
  link?: string;
  /** Company website, shown next to the place. */
  site?: string;
};

const ICONS: Record<Kind, LucideIcon> = {
  work: Briefcase,
  education: GraduationCap,
  certificate: Award,
  achievement: Trophy,
};

/** Work, education, certificates and achievements as one timeline, in that order. */
function useEntries(): Entry[] {
  const { experience, education, certifications, achievements, ui } = useContent();
  return [
    ...experience.map((item) => ({
      kind: "work" as const,
      period: item.period,
      title: item.role,
      place: [item.company, item.location].filter(Boolean).join(" · "),
      summary: item.summary,
      lists: [
        ...(item.website ? [] : [{ title: ui.experience.responsibilities, items: item.responsibilities }]),
        { title: ui.experience.results, items: item.achievements },
      ],
      tech: item.tech,
      site: item.website,
    })),
    ...education.map((item) => ({
      kind: "education" as const,
      period: item.period,
      title: item.title,
      place: item.place,
      summary: item.note,
      lists: [],
      tech: [],
      link: item.link,
    })),
    ...certifications.map((item) => ({
      kind: "certificate" as const,
      period: item.period,
      title: item.title,
      place: item.place,
      summary: item.note,
      lists: [],
      tech: [],
      link: item.link || item.image,
    })),
    ...achievements.map((item) => ({
      kind: "achievement" as const,
      period: item.year,
      title: item.title,
      summary: item.description,
      lists: [],
      tech: [],
    })),
  ];
}

export default function Experience() {
  const { ui } = useContent();
  const entries = useEntries();
  if (!entries.length) return null;

  return (
    <section id="experience" aria-labelledby="experience-title" className="section border-t border-line bg-bg-2">
      <div className="wrap">
        <SectionHeader id="experience-title" index="05" label={ui.experience.label} title={ui.experience.title} text={ui.experience.text} />

        <ol className="relative md:ml-[calc(25%+0.5rem)]">
          {/* The line grows as the timeline scrolls into view */}
          <motion.span
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[7px] w-px origin-top bg-line-strong"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: "0px 0px -20% 0px" }}
            transition={{ duration: 1.4, ease: EASE }}
          />

          {entries.map((entry, i) => {
            const Icon = ICONS[entry.kind];
            const lists = entry.lists.filter((list) => list.items.length);
            return (
              <motion.li
                key={`${entry.kind}-${i}`}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={{ duration: 0.8, ease: EASE }}
                className="relative pb-14 pl-10 last:pb-0 md:pl-14"
              >
                <span aria-hidden="true" className="absolute top-1.5 left-0 grid h-[15px] w-[15px] place-items-center rounded-full border border-accent bg-bg-2">
                  <span className="h-[5px] w-[5px] rounded-full bg-accent" />
                </span>

                {/* On wide screens the period sits to the left of the line */}
                <p className="eyebrow mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 md:absolute md:top-0.5 md:right-[calc(100%+2.5rem)] md:mb-0 md:w-max md:max-w-[14rem] md:justify-end md:text-right">
                  <span className="text-fg tabular-nums">{entry.period}</span>
                </p>

                <p className="eyebrow mb-2 flex items-center gap-2 text-[0.68rem]">
                  <Icon size={13} aria-hidden="true" className="text-accent-ink" />
                  {ui.experience.kinds[entry.kind]}
                </p>
                <h3 className="text-[1.5rem] leading-tight font-semibold tracking-[-0.03em]">{entry.title}</h3>
                {entry.place && (
                  <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-muted">
                    {entry.place}
                    {entry.site && (
                      <ExternalLink
                        href={entry.site}
                        className="group inline-flex items-center gap-1 rounded-full border border-line-strong px-2.5 py-0.5 font-mono text-[0.75rem] text-accent-ink transition-colors hover:border-accent"
                      >
                        {entry.site.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
                        <ArrowUpRight size={13} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </ExternalLink>
                    )}
                  </p>
                )}
                {entry.summary && <p className="mt-4 max-w-[60ch] text-pretty">{entry.summary}</p>}

                {lists.length > 0 && (
                  <div className={`mt-6 grid gap-6 ${lists.length > 1 ? "sm:grid-cols-2" : "max-w-[70ch]"}`}>
                    {lists.map((list) => (
                      <div key={list.title}>
                        <h4 className="eyebrow mb-3 text-[0.68rem]">{list.title}</h4>
                        <ul className="space-y-2 text-[0.95rem] text-muted">
                          {list.items.map((item) => (
                            <li key={item} className="flex gap-3">
                              <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-accent" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}

                {entry.tech.length > 0 && (
                  <ul className="mt-6 flex flex-wrap gap-1.5">
                    {entry.tech.map((tech) => (
                      <li key={tech} className="rounded-md border border-line px-2 py-1 font-mono text-[0.7rem] text-muted">
                        {tech}
                      </li>
                    ))}
                  </ul>
                )}

                {entry.link && (
                  <ExternalLink href={entry.link} className="group mt-5 inline-flex items-center gap-1.5 text-[0.9rem] text-accent-ink">
                    {ui.experience.view}
                    <ArrowUpRight size={15} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </ExternalLink>
                )}
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
