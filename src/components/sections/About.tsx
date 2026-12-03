"use client";

import Image from "next/image";
import { MapPin } from "lucide-react";
import { useContent } from "@/components/LocaleProvider";
import Accent from "@/components/ui/Accent";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";

function TagList({ title, items }: { title: string; items: string[] }) {
  if (!items.length) return null;
  return (
    <div>
      <h3 className="eyebrow mb-4">{title}</h3>
      <ul className="flex flex-wrap gap-2">
        {items.map((item) => (
          <li key={item} className="rounded-full border border-line-strong px-3.5 py-1.5 text-[0.88rem]">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function About() {
  const { about, profile, fullName, ui } = useContent();
  const initials = [profile.firstName, profile.lastName].map((part) => part.charAt(0)).join("");

  return (
    <section id="about" aria-labelledby="about-title" className="section">
      <div className="wrap">
        <SectionHeader id="about-title" index="01" label={ui.about.label} title={about.statement} />

        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          {/* Portrait */}
          <Reveal className="md:col-span-5">
            <figure className="relative">
              <div className="card relative aspect-[4/5] overflow-hidden rounded-2xl bg-bg-2">
                {profile.portrait ? (
                  <Image
                    src={profile.portrait}
                    alt={ui.about.portraitAlt.replace("{name}", fullName)}
                    fill
                    sizes="(min-width: 768px) 40vw, 100vw"
                    unoptimized={profile.portrait.includes("/media/")}
                    className="object-cover object-top"
                  />
                ) : (
                  <div className="grid h-full place-items-center text-[7rem] font-semibold tracking-[-0.06em] text-line-strong" aria-hidden="true">
                    {initials}
                  </div>
                )}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/50 to-transparent" />
              </div>
              <figcaption className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-black/45 px-3.5 py-1.5 text-[0.8rem] text-white backdrop-blur-md">
                <MapPin size={13} aria-hidden="true" />
                {profile.location}
              </figcaption>
            </figure>
          </Reveal>

          {/* Story */}
          <div className="md:col-span-6 md:col-start-7">
            <Reveal>
              <h3 className="eyebrow mb-6">{ui.about.story}</h3>
              <div className="space-y-5 text-[1.075rem] leading-relaxed text-pretty text-muted md:text-lg">
                {about.paragraphs.map((paragraph, i) => (
                  <p key={i} className={i === 0 ? "text-fg" : undefined}>
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>

            {about.philosophy.length > 0 && (
              <Reveal delay={0.05} className="mt-14">
                <h3 className="eyebrow mb-6">{ui.about.philosophy}</h3>
                <ol className="divide-y divide-line border-y border-line">
                  {about.philosophy.map((item, i) => (
                    <li key={i} className="grid gap-2 py-5 sm:grid-cols-[3rem_1fr]">
                      <span className="font-mono text-xs text-accent-ink">0{i + 1}</span>
                      <div>
                        <p className="font-medium">
                          <Accent text={item.title} />
                        </p>
                        <p className="mt-1 text-muted">{item.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </Reveal>
            )}

            <Reveal delay={0.1} className="mt-14 grid gap-10 border-t border-line pt-10 sm:grid-cols-2">
              <TagList title={ui.about.interests} items={about.interests} />
              <TagList title={ui.about.softSkills} items={about.softSkills} />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
