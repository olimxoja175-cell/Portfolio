import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "ghost";

const base =
  "group inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-[0.95rem] font-medium whitespace-nowrap transition-[background-color,color,border-color,transform] duration-300 ease-(--ease-out-expo) active:scale-[0.97] disabled:pointer-events-none disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary: "bg-accent text-on-accent hover:brightness-105",
  ghost: "border border-line-strong text-fg hover:border-fg hover:bg-fg hover:text-bg",
};

/** Classes for a button-looking element; use on <a>, <button> or <Link>. */
export const buttonClass = (variant: Variant = "primary", extra = "") => `${base} ${variants[variant]} ${extra}`;

/** Icon that nudges along when its button is hovered. */
export function ButtonIcon({ children, direction = "diagonal" }: { children: ReactNode; direction?: "diagonal" | "down" | "right" }) {
  const move = {
    diagonal: "group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
    down: "group-hover:translate-y-0.5",
    right: "group-hover:translate-x-0.5",
  }[direction];
  return <span className={`inline-flex transition-transform duration-300 ease-(--ease-out-expo) ${move}`}>{children}</span>;
}

/** External link that opens in a new tab safely. */
export function ExternalLink(props: ComponentProps<"a">) {
  return <a target="_blank" rel="noopener noreferrer" {...props} />;
}
