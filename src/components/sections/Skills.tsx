"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import type { SkillCategory } from "@/data/site";
import { useContent } from "@/components/LocaleProvider";
import Reveal from "@/components/ui/Reveal";
import SampleTag from "@/components/ui/SampleTag";
import SectionHeading from "@/components/ui/SectionHeading";

const EASE = [0.16, 1, 0.3, 1] as const;

function SkillList({ category }: { category: SkillCategory }) {
  return (
    <ul>
      {category.skills.map((skill, i) => (
        <motion.li
          key={skill.name}
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE, delay: i * 0.05 }}
          className={`grid items-baseline gap-1 border-b border-line py-4 md:gap-8 md:py-5 ${skill.note ? "md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]" : ""}`}
        >
          <span className="font-display text-2xl font-medium tracking-tight md:text-3xl">{skill.name}</span>
          {skill.note && <span className="text-muted">{skill.note}</span>}
        </motion.li>
      ))}
    </ul>
  );
}

export default function Skills() {
  const { skills, ui } = useContent();
  const [active, setActive] = useState(0);
  const [openMobile, setOpenMobile] = useState<number | null>(0);
  const current = skills[active];

  return (
    <section id="skills" className="bg-surface py-24 md:py-40">
      <div className="wrap">
        <SectionHeading title={ui.skills.title} label={ui.skills.count.replace("{n}", String(skills.length))} />

        {/* Desktop: pick a category on the left, read its stack on the right */}
        <div className="hidden gap-10 lg:grid lg:grid-cols-12">
          <Reveal as="ul" stagger={0.06} className="lg:col-span-5">
            {skills.map((category, i) => {
              const isActive = i === active;
              return (
                <li key={category.title}>
                  <button
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    aria-pressed={isActive}
                    className="group flex w-full items-center gap-5 py-3 text-left"
                  >
                    <span
                      aria-hidden="true"
                      className={`h-px bg-accent transition-[width] duration-500 ease-(--ease-out-expo) ${isActive ? "w-10" : "w-0"}`}
                    />
                    <span
                      className={`font-display text-[clamp(1.5rem,2.4vw,2.5rem)] leading-tight font-medium tracking-[-0.03em] transition-colors duration-300 ${
                        isActive ? "text-fg" : "text-muted/60 group-hover:text-fg"
                      }`}
                    >
                      {category.title}
                    </span>
                  </button>
                </li>
              );
            })}
          </Reveal>

          <div className="lg:col-span-6 lg:col-start-7">
            <div className="sticky top-28 min-h-[26rem]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.title}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="mb-4 flex items-center justify-between gap-4 border-b border-line pb-5">
                    <p className="text-lg text-muted">{current.summary}</p>
                    <SampleTag show={current.sample} />
                  </div>
                  <SkillList category={current} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Mobile and tablet: one category open at a time */}
        <ul className="border-t border-line lg:hidden">
          {skills.map((category, i) => {
            const isOpen = openMobile === i;
            return (
              <li key={category.title} className="border-b border-line">
                <button
                  type="button"
                  onClick={() => setOpenMobile(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                >
                  <span className="font-display text-2xl font-medium tracking-tight">{category.title}</span>
                  <Plus
                    aria-hidden="true"
                    className={`h-5 w-5 shrink-0 transition-transform duration-500 ease-(--ease-out-expo) ${isOpen ? "rotate-45 text-accent" : ""}`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.6, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <div className="pb-6">
                        <div className="mb-2 flex items-center justify-between gap-4">
                          <p className="text-muted">{category.summary}</p>
                          <SampleTag show={category.sample} />
                        </div>
                        <SkillList category={category} />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
