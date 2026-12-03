"use client";

import { motion } from "framer-motion";
import { useContent } from "@/components/LocaleProvider";
import { TechIcon, techColor } from "@/components/ui/icons";
import Reveal, { EASE } from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";

export default function Skills() {
  const { skills, ui } = useContent();

  return (
    <section id="skills" aria-labelledby="skills-title" className="section border-t border-line bg-bg-2">
      <div className="wrap">
        <SectionHeader id="skills-title" index="02" label={ui.skills.label} title={ui.skills.title} text={ui.skills.text} />

        <div className="divide-y divide-line border-y border-line">
          {skills.map((category, c) => (
            <div key={category.title} className="grid gap-6 py-8 md:grid-cols-12 md:gap-8 md:py-10">
              <Reveal className="md:col-span-4">
                <p className="font-mono text-xs text-accent-ink">0{c + 1}</p>
                <h3 className="mt-2 text-xl font-semibold tracking-[-0.03em]">{category.title}</h3>
                {category.summary && <p className="mt-1.5 max-w-[30ch] text-[0.95rem] text-muted">{category.summary}</p>}
              </Reveal>

              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:col-span-8 lg:grid-cols-4">
                {category.skills.map((skill, i) => {
                  const color = techColor(skill.name);
                  return (
                    <motion.li
                      key={skill.name}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                      transition={{ duration: 0.6, ease: EASE, delay: i * 0.05 }}
                      style={color ? ({ "--brand": color } as React.CSSProperties) : undefined}
                      className="group card flex items-center gap-3 rounded-xl px-4 py-3.5 transition-[border-color,transform] duration-300 ease-(--ease-out-expo) hover:-translate-y-0.5 hover:border-line-strong"
                      title={skill.note || undefined}
                    >
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-bg-2 text-muted transition-colors duration-300 group-hover:text-[var(--brand,var(--accent-text))]">
                        <TechIcon name={skill.name} size={18} />
                      </span>
                      <span className="text-[0.92rem] leading-tight font-medium">{skill.name}</span>
                    </motion.li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
