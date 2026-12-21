"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useContent } from "@/components/LocaleProvider";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

/** True only on devices with a real mouse, after mount. Touch screens get no pointer effects. */
function useFinePointer() {
  const [fine, setFine] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(pointer: fine)");
    const update = () => setFine(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return fine;
}

/** Thin accent line at the very top that fills as the page is read. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return <motion.div aria-hidden="true" style={{ scaleX }} className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-accent" />;
}

/** Around the mouse the background grid lights up in the accent colour, like a torch on graph paper. */
export function CursorGlow() {
  const fine = useFinePointer();
  const reduce = useReducedMotion();
  const x = useMotionValue(-1000);
  const y = useMotionValue(-1000);
  const sx = useSpring(x, { stiffness: 120, damping: 22, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 120, damping: 22, mass: 0.6 });
  const mask = useMotionTemplate`radial-gradient(240px circle at ${sx}px ${sy}px, black, transparent 75%)`;

  useEffect(() => {
    if (!fine || reduce) return;
    const move = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [fine, reduce, x, y]);

  if (!fine || reduce) return null;
  return <motion.div aria-hidden="true" style={{ maskImage: mask, WebkitMaskImage: mask }} className="grid-lit pointer-events-none fixed inset-0 -z-10" />;
}

/** Pulls its content gently toward the mouse, and lets go with a spring. */
export function Magnetic({ children, strength = 0.35 }: { children: ReactNode; strength?: number }) {
  const fine = useFinePointer();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const x = useSpring(0, { stiffness: 220, damping: 16, mass: 0.4 });
  const y = useSpring(0, { stiffness: 220, damping: 16, mass: 0.4 });
  const active = fine && !reduce;

  return (
    <motion.span
      ref={ref}
      style={{ x, y }}
      className="inline-flex"
      onPointerMove={(event) => {
        if (!active || !ref.current) return;
        const box = ref.current.getBoundingClientRect();
        x.set((event.clientX - box.left - box.width / 2) * strength);
        y.set((event.clientY - box.top - box.height / 2) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.span>
  );
}

/** Tilts in 3D toward the mouse, with a light sheen that follows it. */
export function Tilt({ children, max = 7, className = "" }: { children: ReactNode; max?: number; className?: string }) {
  const fine = useFinePointer();
  const reduce = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const spring = { stiffness: 160, damping: 18, mass: 0.5 };
  const rotateY = useSpring(useTransform(px, [0, 1], [-max, max]), spring);
  const rotateX = useSpring(useTransform(py, [0, 1], [max, -max]), spring);
  const sheenX = useTransform(px, (v) => `${v * 100}%`);
  const sheenY = useTransform(py, (v) => `${v * 100}%`);
  const sheen = useMotionTemplate`radial-gradient(420px circle at ${sheenX} ${sheenY}, rgb(255 255 255 / 0.14), transparent 60%)`;
  const [hover, setHover] = useState(false);
  const active = fine && !reduce;

  return (
    <div className={`[perspective:1200px] ${className}`}>
      <motion.div
        style={active ? { rotateX, rotateY, transformStyle: "preserve-3d" } : undefined}
        className="relative"
        onPointerMove={(event) => {
          if (!active) return;
          const box = event.currentTarget.getBoundingClientRect();
          px.set((event.clientX - box.left) / box.width);
          py.set((event.clientY - box.top) / box.height);
        }}
        onPointerEnter={() => setHover(true)}
        onPointerLeave={() => {
          setHover(false);
          px.set(0.5);
          py.set(0.5);
        }}
      >
        {children}
        {active && (
          <motion.div
            aria-hidden="true"
            style={{ background: sheen }}
            animate={{ opacity: hover ? 1 : 0 }}
            transition={{ duration: 0.4 }}
            className="pointer-events-none absolute inset-0 z-10 rounded-2xl mix-blend-soft-light"
          />
        )}
      </motion.div>
    </div>
  );
}

/** An endless band of words that drifts sideways and leans with the scroll. */
export function Marquee({ items }: { items: string[] }) {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const drift = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -240]);
  if (!items.length) return null;
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {items.map((item, i) => (
        <li key={`${item}-${i}`} className="flex items-center">
          <span className={`px-8 text-[clamp(2.25rem,6vw,5rem)] font-semibold tracking-[-0.05em] whitespace-nowrap ${i % 2 ? "text-outline" : "text-fg"}`}>
            {item}
          </span>
          <span className="text-[clamp(1.25rem,3vw,2.25rem)] text-accent-ink" aria-hidden="true">
            ✦
          </span>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="relative overflow-hidden border-y border-line bg-bg py-8 md:py-10">
      {/* Two layers: the scroll moves the outer one, the CSS loop moves the inner one. */}
      <motion.div style={{ x: drift }}>
        <div className="marquee flex w-max">
          {row(false)}
          {row(true)}
        </div>
      </motion.div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-bg to-transparent" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-bg to-transparent" />
    </div>
  );
}

/** The band filled with every skill from the Skills section. */
export function TechBand() {
  const { skills } = useContent();
  return <Marquee items={skills.flatMap((category) => category.skills.map((skill) => skill.name))} />;
}
