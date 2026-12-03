"use client";

import { showSampleTags } from "@/data/site";
import { useContent } from "@/components/LocaleProvider";

/** Marks placeholder content. Disappears when `showSampleTags` is false in src/data/site.ts. */
export default function SampleTag({ show, className = "" }: { show?: boolean; className?: string }) {
  const { ui } = useContent();
  if (!show || !showSampleTags) return null;
  return (
    <span
      title={ui.sampleHint}
      className={`label inline-flex items-center rounded-full border border-accent/50 px-2 py-0.5 text-[0.625rem] text-accent ${className}`}
    >
      {ui.sample}
    </span>
  );
}
