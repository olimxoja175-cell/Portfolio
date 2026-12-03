"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useContent } from "@/components/LocaleProvider";
import Reveal from "@/components/ui/Reveal";
import SampleTag from "@/components/ui/SampleTag";
import SectionHeading from "@/components/ui/SectionHeading";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Experience() {
  const { experience, ui } = useContent();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="experience" className="py-24 md:py-40">
      <div className="wrap">
        <SectionHeading title={ui.experience.title} label={ui.experience.label} />

        <Reveal as="ol" stagger={0.1} className="border-t border-line">
          {experience.map((job, i) => {
            const isOpen = open === i;
            const panelId = `experience-panel-${i}`;
            return (
              <li key={i} className="group/row relative border-b border-line">
                {/* Soft wash that slides in behind the row on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-x-3 inset-y-0 origin-bottom scale-y-0 rounded-2xl bg-surface md:-inset-x-8 transition-transform duration-500 ease-(--ease-out-expo) group-hover/row:scale-y-100"
                />
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="relative grid w-full grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 py-7 text-left md:grid-cols-12 md:gap-x-10 md:py-10"
                >
                  <span className="label col-span-2 text-muted md:col-span-3">{job.period}</span>
                  <span className="md:col-span-5">
                    <span className="block font-display text-[clamp(1.75rem,3.6vw,3.5rem)] leading-[1.02] font-medium tracking-[-0.035em]">
                      {job.company}
                    </span>
                  </span>
                  <span className="col-start-1 flex flex-wrap items-center gap-3 text-lg text-fg/85 md:col-span-3 md:col-start-auto">
                    {job.role}
                    <SampleTag show={job.sample} />
                  </span>
                  <span className="col-start-2 row-start-2 justify-self-end md:col-span-1 md:col-start-auto md:row-start-auto">
                    <span
                      className={`grid h-11 w-11 place-items-center rounded-full border transition-[transform,background-color,border-color,color] duration-500 ease-(--ease-out-expo) ${
                        isOpen ? "rotate-45 border-accent bg-accent text-bg" : "border-line"
                      }`}
                    >
                      <Plus size={18} aria-hidden="true" />
                    </span>
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.7, ease: EASE }}
                      className="relative overflow-hidden"
                    >
                      <div className="grid gap-10 pt-2 pb-10 md:grid-cols-12 md:pb-14">
                        <div className="order-last md:order-none md:col-span-3">
                          {job.location && (
                            <>
                              <h4 className="label mb-3 text-muted">{ui.experience.location}</h4>
                              <p>{job.location}</p>
                            </>
                          )}
                          <h4 className={`label mb-4 text-muted ${job.location ? "mt-8" : ""}`}>{ui.experience.technologies}</h4>
                          <ul className="flex flex-wrap gap-2 md:max-w-[16rem]">
                            {job.tech.map((t, k) => (
                              <li key={`${t}-${k}`} className="rounded-full border border-line px-3.5 py-1.5 text-sm">
                                {t}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="md:col-span-5">
                          <h4 className="label mb-3 text-muted">{ui.experience.overview}</h4>
                          <p className="max-w-[46ch] text-xl leading-snug">{job.summary}</p>
                          <h4 className="label mt-8 mb-4 text-muted">{ui.experience.responsibilities}</h4>
                          <ul className="space-y-3">
                            {job.responsibilities.map((item) => (
                              <li key={item} className="flex gap-4 text-fg/85">
                                <span className="mt-[0.7em] h-px w-4 shrink-0 bg-muted" aria-hidden="true" />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                        {job.achievements.length > 0 && (
                          <div className="md:col-span-4">
                            <h4 className="label mb-4 text-accent">{ui.experience.results}</h4>
                            <ul className="space-y-3">
                              {job.achievements.map((item) => (
                                <li key={item} className="flex gap-4 border-b border-line pb-3 last:border-0">
                                  <span className="mt-[0.7em] h-px w-4 shrink-0 bg-accent" aria-hidden="true" />
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
