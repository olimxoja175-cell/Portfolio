"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useContent } from "@/components/LocaleProvider";
import Accent from "@/components/ui/Accent";
import { buttonClass, ButtonIcon } from "@/components/ui/Button";

export default function NotFound() {
  const { ui, locale } = useContent();

  return (
    <section className="wrap flex min-h-svh flex-col justify-center py-32">
      <p className="eyebrow mb-6 text-accent-ink">{ui.notFound.label}</p>
      <h1 className="max-w-[14ch] text-[clamp(3rem,9vw,7.5rem)] leading-[0.95] font-semibold tracking-[-0.055em]">
        <Accent text={ui.notFound.title} />
      </h1>
      <p className="mt-8 max-w-[44ch] text-lg text-muted">{ui.notFound.text}</p>
      <div className="mt-10">
        <Link href={`/${locale}`} className={buttonClass("primary")}>
          <ButtonIcon direction="right">
            <ArrowLeft size={17} aria-hidden="true" />
          </ButtonIcon>
          {ui.notFound.back}
        </Link>
      </div>
    </section>
  );
}
