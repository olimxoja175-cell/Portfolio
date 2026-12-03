"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

const INTERACTIVE = "a, button, [role='button'], summary, label";
const TYPING = "input, textarea, select";

/**
 * Follower cursor for mouse users. It grows over links, and turns into a
 * labelled disc over anything with a `data-cursor="Text"` attribute.
 * The native pointer stays visible, so nothing depends on it.
 */
export default function Cursor() {
  const el = useRef<HTMLDivElement>(null);
  const text = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = el.current;
    if (!node || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    gsap.set(node, { xPercent: -50, yPercent: -50 });
    const xTo = gsap.quickTo(node, "x", { duration: 0.5, ease: "power3" });
    const yTo = gsap.quickTo(node, "y", { duration: 0.5, ease: "power3" });
    let visible = false;

    const onMove = (e: MouseEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
      if (!visible) {
        visible = true;
        gsap.set(node, { x: e.clientX, y: e.clientY });
        gsap.to(node, { opacity: 1, duration: 0.3 });
      }
      const target = e.target instanceof Element ? e.target : null;
      const labelled = target?.closest<HTMLElement>("[data-cursor]");
      let state = "idle";
      if (labelled) {
        state = "label";
        if (text.current) text.current.textContent = labelled.dataset.cursor ?? "";
      } else if (target?.closest(TYPING)) {
        state = "hidden";
      } else if (target?.closest(INTERACTIVE)) {
        state = "link";
      }
      if (node.dataset.state !== state) node.dataset.state = state;
    };

    const onLeave = () => {
      visible = false;
      gsap.to(node, { opacity: 0, duration: 0.2 });
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div ref={el} className="cursor" data-state="idle" aria-hidden="true">
      <span ref={text} />
    </div>
  );
}
