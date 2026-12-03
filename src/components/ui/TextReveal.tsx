"use client";

import { useRef, type ElementType } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

type Props = {
  /** Wrap words in *asterisks* to set them in the italic serif accent. */
  text: string;
  as?: ElementType;
  className?: string;
  delay?: number;
  stagger?: number;
  /** Set to false when a parent timeline animates the `.tr-word` elements itself. */
  scroll?: boolean;
};

export function splitAccent(text: string) {
  let accent = false;
  return text.split(/\s+/).map((raw) => {
    const opens = raw.startsWith("*");
    const closes = raw.endsWith("*") && raw.length > 1;
    if (opens) accent = true;
    const token = { word: raw.replace(/\*/g, ""), accent };
    if (closes) accent = false;
    return token;
  });
}

/** Text whose words rise out of a mask, one after another, when scrolled into view. */
export default function TextReveal({ text, as: Tag = "p", className, delay = 0, stagger = 0.04, scroll = true }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!scroll || !ref.current) return;
      gsap.from(ref.current.querySelectorAll(".tr-word"), {
        yPercent: 120,
        duration: 1.1,
        ease: "expo.out",
        stagger,
        delay,
        scrollTrigger: { trigger: ref.current, start: "top 88%", once: true },
      });
    },
    { scope: ref },
  );

  const tokens = splitAccent(text);

  return (
    <Tag ref={ref} className={className}>
      <span className="sr-only">{text.replace(/\*/g, "")}</span>
      <span aria-hidden="true">
        {tokens.map((t, i) => (
          <span key={i}>
            <span className="tr-mask">
              <span className={`tr-word ${t.accent ? "accent" : ""}`}>{t.word}</span>
            </span>
            {i < tokens.length - 1 ? " " : ""}
          </span>
        ))}
      </span>
    </Tag>
  );
}
