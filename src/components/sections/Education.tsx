"use client";

import { ArrowUpRight } from "lucide-react";
import type { Education as Entry } from "@/data/site";
import { useContent } from "@/components/LocaleProvider";
import Reveal from "@/components/ui/Reveal";
import SampleTag from "@/components/ui/SampleTag";
import SectionHeading from "@/components/ui/SectionHeading";

function Column({ title, entries, viewLabel }: { title: string; entries: Entry[]; viewLabel: string }) {
  return (
    <div>
      <h3 className="label mb-6 flex items-center gap-3 text-accent">
        <span className="h-px w-8 bg-accent" aria-hidden="true" />
        {title}
      </h3>
      <Reveal as="ul" stagger={0.08} className="border-t border-line">
        {entries.map((entry, i) => (
          <li
            key={`${entry.title}-${i}`}
            className="group relative grid gap-2 border-b border-line py-7 transition-[padding] duration-500 ease-(--ease-out-expo) hover:pl-5 sm:grid-cols-[1fr_auto] sm:gap-8"
          >
            <span
              aria-hidden="true"
              className="absolute top-0 left-0 h-full w-px origin-top scale-y-0 bg-accent transition-transform duration-500 ease-(--ease-out-expo) group-hover:scale-y-100"
            />
            <div>
              <h4 className="flex flex-wrap items-center gap-3 font-display text-2xl leading-tight font-medium tracking-tight md:text-3xl">
                {entry.title}
                <SampleTag show={entry.sample} />
              </h4>
              <p className="mt-2 text-fg/85">{entry.place}</p>
              {entry.note && <p className="mt-1 text-muted">{entry.note}</p>}
              {entry.link && (
                <a href={entry.link} target="_blank" rel="noreferrer" className="label link-line mt-4 inline-flex items-center gap-2 text-accent">
                  {viewLabel} <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              )}
            </div>
            <div className="flex items-start gap-5 sm:flex-col sm:items-end">
              <p className="label pt-2 text-muted">{entry.period}</p>
              {entry.image && (
                <a
                  href={entry.image}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${entry.title}: ${viewLabel}`}
                  className="card block w-28 overflow-hidden rounded-lg transition-transform duration-500 ease-(--ease-out-expo) hover:scale-[1.04] sm:w-36"
                >
                  {/* Uploaded in the admin, so its size is not known in advance. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={entry.image} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover" />
                </a>
              )}
            </div>
          </li>
        ))}
      </Reveal>
    </div>
  );
}

export default function Education() {
  const { certifications, education, ui } = useContent();

  return (
    <section id="education" className="py-24 md:py-40">
      <div className="wrap">
        <SectionHeading title={ui.education.title} label={ui.education.label} />
        <div className={`grid gap-16 ${education.length && certifications.length ? "lg:grid-cols-2 lg:gap-14 xl:gap-24" : "max-w-4xl"}`}>
          {education.length > 0 && <Column title={ui.education.education} entries={education} viewLabel={ui.education.view} />}
          {certifications.length > 0 && <Column title={ui.education.certificates} entries={certifications} viewLabel={ui.education.view} />}
        </div>
      </div>
    </section>
  );
}
