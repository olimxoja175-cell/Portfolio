"use client";

import { useRef, type ElementType } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

type Props = {
  children: React.ReactNode;
  as?: ElementType;
  className?: string;
  delay?: number;
  /** Animate each direct child in turn instead of the block as a whole. */
  stagger?: number;
  y?: number;
};

/** Fades and lifts content into place the first time it scrolls into view. */
export default function Reveal({ children, as: Tag = "div", className, delay = 0, stagger, y = 36 }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const node = ref.current;
      if (!node) return;
      const targets = stagger ? Array.from(node.children) : node;
      gsap.from(targets, {
        y,
        opacity: 0,
        duration: 1.1,
        ease: "expo.out",
        delay,
        stagger: stagger ?? 0,
        scrollTrigger: { trigger: node, start: "top 88%", once: true },
      });
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
