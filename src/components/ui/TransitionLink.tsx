"use client";

import Link from "next/link";
import type { ComponentProps, MouseEvent } from "react";
import { useShell } from "@/components/AppShell";
import { useContent } from "@/components/LocaleProvider";
import { withLocale } from "@/i18n/config";

type Props = Omit<ComponentProps<typeof Link>, "href"> & {
  href: string;
  /** Text shown on the curtain while the next page loads. */
  label?: string;
};

/** A normal link that plays the curtain transition for in-site navigation. */
export default function TransitionLink({ href, label, onClick, children, ...rest }: Props) {
  const { navigate } = useShell();
  const { locale } = useContent();
  // Links are written without a language ("/#work"); the current one is added here.
  const localised = withLocale(locale, href);

  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(localised, label);
  };

  return (
    <Link href={localised} onClick={handle} {...rest}>
      {children}
    </Link>
  );
}
