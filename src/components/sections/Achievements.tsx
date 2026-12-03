"use client";

import { useContent } from "@/components/LocaleProvider";
import Reveal from "@/components/ui/Reveal";
import SampleTag from "@/components/ui/SampleTag";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Achievements() {
  const { achievements, ui } = useContent();
  if (achievements.length === 0) return null;

  return (
    <section id="achievements" className="pb-24 md:pb-40">
      <div className="wrap">
        <SectionHeading title={ui.achievements.title} label={ui.achievements.label} />
        <Reveal as="ul" stagger={0.1} className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {achievements.map((item, i) => (
            <li
              key={`${item.title}-${i}`}
              className="group relative flex min-h-[19rem] flex-col justify-between card overflow-hidden rounded-2xl bg-surface p-7 md:p-9"
            >
              {/* Accent sheet that rises on hover */}
              <span
                aria-hidden="true"
                className="absolute inset-0 translate-y-full bg-accent transition-transform duration-700 ease-(--ease-out-expo) group-hover:translate-y-0"
              />
              <div className="relative flex items-start justify-between gap-4">
                <span className="font-display text-5xl leading-none font-semibold tracking-[-0.05em] text-accent transition-colors duration-500 group-hover:text-bg md:text-6xl">
                  {item.year}
                </span>
                <SampleTag show={item.sample} className="transition-colors duration-500 group-hover:border-bg/50 group-hover:text-bg" />
              </div>
              <div className="relative transition-colors duration-500 group-hover:text-bg">
                <h3 className="font-display text-2xl leading-tight font-medium tracking-tight md:text-3xl">{item.title}</h3>
                <p className="mt-3 text-muted transition-colors duration-500 group-hover:text-bg/75">{item.description}</p>
              </div>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
