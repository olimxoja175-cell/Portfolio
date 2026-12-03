"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import TextReveal from "@/components/ui/TextReveal";

/** Large section title with a rule that draws in beneath it. */
export default function SectionHeading({
  title,
  label,
}: {
  title: string;
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from(".heading-rule", {
        scaleX: 0,
        duration: 1.6,
        ease: "expo.inOut",
        scrollTrigger: { trigger: ref.current, start: "top 88%", once: true },
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="mb-12 md:mb-20">
      <div className="flex items-end justify-between gap-6 pb-6 md:pb-8">
        <TextReveal
          as="h2"
          text={title}
          className="font-display text-[clamp(2.75rem,8.5vw,8.5rem)] leading-[0.9] font-semibold tracking-[-0.05em]"
        />
        <span className="label hidden pb-3 whitespace-nowrap text-muted sm:block">{label}</span>
      </div>
      <span className="heading-rule block h-px origin-left bg-line" />
    </div>
  );
}
