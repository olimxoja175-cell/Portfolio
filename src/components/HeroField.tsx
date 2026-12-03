"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/gsap";

/**
 * Background for the hero: a grid of points with slow waves moving through
 * it. Points near the pointer take on the accent colour. Drawn on a
 * canvas, paused whenever the hero is off screen.
 */
export default function HeroField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = prefersReducedMotion();
    // Dot colours follow the active theme; re-read whenever it changes.
    let dotStrength = 1;
    let base = "236,238,242";
    let warm = "143,169,214";
    const readColors = () => {
      const styles = getComputedStyle(canvas);
      base = styles.getPropertyValue("--fg-rgb").trim() || base;
      warm = styles.getPropertyValue("--accent-rgb").trim() || warm;
      // Dark dots on a light ground read stronger, so they are drawn a little fainter.
      dotStrength = Number(styles.getPropertyValue("--dot-strength")) || 1;
    };
    readColors();
    const themeObserver = new MutationObserver(() => {
      readColors();
      draw(performance.now());
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999 };
    let width = 0;
    let height = 0;
    let gap = 26;
    let frame = 0;
    let running = false;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      gap = width < 768 ? 22 : 28;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(performance.now());
    };

    const draw = (now: number) => {
      const t = now * 0.00035;
      pointer.x += (pointer.tx - pointer.x) * 0.08;
      pointer.y += (pointer.ty - pointer.y) * 0.08;
      ctx.clearRect(0, 0, width, height);

      for (let y = gap / 2; y < height; y += gap) {
        for (let x = gap / 2; x < width; x += gap) {
          // Three overlapping waves, normalised to 0..1
          const wave =
            (Math.sin(x * 0.0042 + t * 1.7) + Math.cos(y * 0.0061 - t * 1.2) + Math.sin((x + y) * 0.0028 + t) + 3) / 6;
          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const near = Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy) / 240);
          const size = 1 + wave * 1.6 + near * 2.2;
          const alpha = 0.05 + wave * wave * 0.3 + near * 0.55;

          ctx.fillStyle = near > 0.02 ? `rgba(${warm},${alpha})` : `rgba(${base},${alpha * dotStrength})`;
          ctx.fillRect(x - size / 2 + dx * near * 0.06, y - size / 2 + dy * near * 0.06, size, size);
        }
      }
    };

    const loop = (now: number) => {
      draw(now);
      frame = requestAnimationFrame(loop);
    };
    const start = () => {
      if (running || reduced) return;
      running = true;
      frame = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(frame);
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.tx = e.clientX - r.left;
      pointer.ty = e.clientY - r.top;
    };

    const observer = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()));
    observer.observe(canvas);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    resize();

    return () => {
      stop();
      observer.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 h-full w-full" />;
}
