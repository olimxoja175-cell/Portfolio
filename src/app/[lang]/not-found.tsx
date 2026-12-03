"use client";

import { useContent } from "@/components/LocaleProvider";
import { splitAccent } from "@/components/ui/TextReveal";
import TransitionLink from "@/components/ui/TransitionLink";

export default function NotFound() {
  const { ui } = useContent();

  return (
    <section className="wrap flex min-h-svh flex-col justify-center py-32">
      <p className="label mb-6 text-accent">{ui.notFound.label}</p>
      <h1 className="max-w-[14ch] font-display text-[clamp(3rem,10vw,10rem)] leading-[0.9] font-semibold tracking-[-0.05em]">
        {splitAccent(ui.notFound.title).map((token, i) => (
          <span key={i} className={token.accent ? "accent" : ""}>
            {token.word}{" "}
          </span>
        ))}
      </h1>
      <p className="mt-8 max-w-[44ch] text-xl text-muted">{ui.notFound.text}</p>
      <div className="mt-10">
        <TransitionLink
          href="/"
          label={ui.home}
          className="inline-flex rounded-full bg-fg px-7 py-3.5 font-medium text-bg transition-colors duration-300 hover:bg-accent"
        >
          {ui.notFound.back}
        </TransitionLink>
      </div>
    </section>
  );
}
