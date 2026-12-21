import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "ghost";

const base =
  "btn group relative isolate inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-6 py-3.5 text-[0.95rem] font-medium whitespace-nowrap disabled:pointer-events-none disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary: "btn-primary bg-accent text-on-accent",
  ghost: "btn-ghost border border-line-strong text-fg",
};

/** Classes for a button-looking element; use on <a>, <button> or <Link>. */
export const buttonClass = (variant: Variant = "primary", extra = "") => `${base} ${variants[variant]} ${extra}`;

/**
 * Arrow in a small circle: on hover it slides out and a copy slides in from the other side.
 * The copy is decorative, so screen readers hear the label only once.
 */
export function ButtonIcon({ children, direction = "diagonal" }: { children: ReactNode; direction?: "diagonal" | "down" | "right" }) {
  const motion = {
    diagonal: ["group-hover:translate-x-[150%] group-hover:-translate-y-[150%]", "-translate-x-[150%] translate-y-[150%]"],
    down: ["group-hover:translate-y-[150%]", "-translate-y-[150%]"],
    right: ["group-hover:translate-x-[150%]", "-translate-x-[150%]"],
  }[direction];
  const slide = "transition-transform duration-500 ease-(--ease-out-expo)";
  return (
    <span aria-hidden="true" className="btn-icon relative grid h-7 w-7 shrink-0 place-items-center overflow-hidden rounded-full">
      <span className={`inline-flex ${slide} ${motion[0]}`}>{children}</span>
      <span className={`absolute inline-flex ${slide} ${motion[1]} group-hover:translate-x-0 group-hover:translate-y-0`}>{children}</span>
    </span>
  );
}

/** External link that opens in a new tab safely. */
export function ExternalLink(props: ComponentProps<"a">) {
  return <a target="_blank" rel="noopener noreferrer" {...props} />;
}
