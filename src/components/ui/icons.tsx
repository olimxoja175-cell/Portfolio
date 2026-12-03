import type { SVGProps } from "react";
import { Bot, Code2, Sparkles, type LucideIcon } from "lucide-react";
import {
  siBootstrap,
  siCss,
  siDjango,
  siFigma,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siNextdotjs,
  siPostgresql,
  siPython,
  siReact,
  siSass,
  siTailwindcss,
  siTelegram,
  siTypescript,
  siVite,
  type SimpleIcon,
} from "simple-icons";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function BrandSvg({ icon, size = 20, ...rest }: IconProps & { icon: { path: string } }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true" focusable="false" {...rest}>
      <path d={icon.path} />
    </svg>
  );
}

/* LinkedIn is not part of simple-icons, so its mark is kept here. */
const linkedin = {
  path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
};

export const GithubIcon = (props: IconProps) => <BrandSvg icon={siGithub} {...props} />;
export const TelegramIcon = (props: IconProps) => <BrandSvg icon={siTelegram} {...props} />;
export const LinkedinIcon = (props: IconProps) => <BrandSvg icon={linkedin} {...props} />;

/** Brand marks matched by a keyword in the skill's name (lower case). */
const BRANDS: [string, SimpleIcon][] = [
  ["html", siHtml5],
  ["sass", siSass],
  ["scss", siSass],
  ["tailwind", siTailwindcss],
  ["css", siCss],
  ["typescript", siTypescript],
  ["javascript", siJavascript],
  ["next", siNextdotjs],
  ["react", siReact],
  ["bootstrap", siBootstrap],
  ["github", siGithub],
  ["git", siGit],
  ["figma", siFigma],
  ["telegram", siTelegram],
  ["django", siDjango],
  ["postgres", siPostgresql],
  ["python", siPython],
  ["vite", siVite],
];

const FALLBACKS: [RegExp, LucideIcon][] = [
  [/\bai\b|ии|sun.iy|intellekt/i, Sparkles],
  [/bot/i, Bot],
];

/** The icon for a technology: its brand mark when known, a neutral symbol otherwise. */
export function TechIcon({ name, size = 22, className }: { name: string; size?: number; className?: string }) {
  const key = name.toLowerCase();
  const brand = BRANDS.find(([word]) => key.includes(word))?.[1];
  if (brand) return <BrandSvg icon={brand} size={size} className={className} />;
  const Fallback = FALLBACKS.find(([test]) => test.test(name))?.[1] ?? Code2;
  return <Fallback size={size} strokeWidth={1.6} className={className} aria-hidden="true" />;
}

/** The brand colour for a technology, if it has one (used as a soft hover tint). */
export function techColor(name: string) {
  const key = name.toLowerCase();
  const brand = BRANDS.find(([word]) => key.includes(word))?.[1];
  if (!brand) return null;
  // Near-black marks (GitHub, Next.js) would vanish on the dark theme: keep the accent for those.
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(brand.hex.slice(i, i + 2), 16));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 60 ? null : `#${brand.hex}`;
}
