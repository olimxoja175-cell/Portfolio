"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useContent } from "@/components/LocaleProvider";
import { buttonClass, ButtonIcon, ExternalLink } from "@/components/ui/Button";
import Reveal, { EASE } from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";

const host = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

/** The company I work at now: what it does, its site, and my part in the team. */
export default function Workplace() {
  const { experience, ui } = useContent();
  const job = experience.find((item) => item.website) ?? experience[0];
  if (!job) return null;
  const w = ui.workplace;
  const site = job.website;

  const shot = (
    <div
      className="card group/frame relative overflow-hidden rounded-2xl bg-bg-2"
      onPointerMove={(event) => {
        const box = event.currentTarget.getBoundingClientRect();
        event.currentTarget.style.setProperty("--mx", `${event.clientX - box.left}px`);
        event.currentTarget.style.setProperty("--my", `${event.clientY - box.top}px`);
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-300 group-hover/frame:opacity-100"
        style={{ background: "radial-gradient(340px circle at var(--mx, 50%) var(--my, -60%), rgb(255 255 255 / 0.16), transparent 62%)" }}
      />
      {site && (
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
        <span className="min-w-0 flex-1 truncate rounded-md bg-bg px-3 py-1 font-mono text-[0.68rem] text-muted">
          {site ? host(site) : job.company}
        </span>
      </div>
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src="/projects/upgrow.jpg"
          alt={w.shot.replace("{name}", job.company)}
          fill
          sizes="(min-width: 1024px) 58vw, 100vw"
          className="object-cover object-top transition-transform duration-[1.2s] ease-(--ease-out-expo) group-hover/frame:scale-[1.03]"
        />
      </div>
    </div>
  );

  return (
    <section id="workplace" aria-labelledby="workplace-title" className="section border-t border-line">
      <div className="wrap">
        <SectionHeader id="workplace-title" index="02" label={w.label} title={w.title} text={w.text} />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Company site */}
          <motion.div
            initial={{ clipPath: "inset(18% 10% 18% 10% round 28px)", scale: 0.94 }}
            whileInView={{ clipPath: "inset(0% 0% 0% 0% round 16px)", scale: 1 }}
            viewport={{ once: true, margin: "0px 0px -15% 0px" }}
            transition={{ duration: 1.3, ease: EASE }}
            className="min-w-0 self-start lg:sticky lg:top-28 lg:col-span-7"
          >
            {site ? (
              <ExternalLink href={site} tabIndex={-1} aria-hidden="true" className="block">
                {shot}
              </ExternalLink>
            ) : (
              shot
            )}

            {/* Company figures */}
            <dl className="mt-6 grid grid-cols-3 gap-3">
              {w.stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, ease: EASE, delay: 0.15 + i * 0.1 }}
                  className="rounded-2xl border border-line bg-bg-2 px-4 py-4 sm:px-5"
                >
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <span className="block text-[clamp(1.6rem,3.4vw,2.4rem)] leading-none font-semibold tracking-[-0.04em] text-accent-ink">
                      {stat.value}
                    </span>
                    <span className="mt-2 block text-[0.82rem] leading-snug text-muted">{stat.label}</span>
                  </dd>
                </motion.div>
              ))}
            </dl>
            <p className="mt-3 font-mono text-[0.7rem] text-muted">{w.source}</p>
          </motion.div>

          {/* About the company and my part */}
          <div className="min-w-0 lg:col-span-5">
            <Reveal>
              <p className="eyebrow">{w.companyLabel}</p>
              <h3 className="mt-3 text-[clamp(1.9rem,3.6vw,2.6rem)] leading-tight font-semibold tracking-[-0.04em]">{job.company}</h3>
              <p className="mt-4 text-[1.05rem] leading-relaxed text-muted">{w.about}</p>
            </Reveal>

            <Reveal delay={0.1}>
              <dl className="mt-8 border-t border-line">
                {[
                  { label: w.role, value: job.role },
                  { label: w.since, value: job.period },
                  { label: w.projects, value: w.projectsValue },
                ].map((row) => (
                  <div key={row.label} className="grid grid-cols-[8.5rem_1fr] gap-4 border-b border-line py-3.5 text-[0.95rem]">
                    <dt className="text-muted">{row.label}</dt>
                    <dd>{row.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            {job.responsibilities.length > 0 && (
              <Reveal delay={0.15}>
                <h4 className="eyebrow mt-10 mb-4">{w.myPart}</h4>
                <ul className="space-y-3">
                  {job.responsibilities.map((item) => (
                    <li key={item} className="flex gap-3 leading-relaxed text-muted">
                      <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}

            {site && (
              <Reveal delay={0.2}>
                <ExternalLink href={site} className={buttonClass("primary", "mt-10")}>
                  {w.visit.replace("{site}", host(site))}
                  <ButtonIcon>
                    <ArrowUpRight size={16} />
                  </ButtonIcon>
                </ExternalLink>
              </Reveal>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
