"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Download, Mail, Phone } from "lucide-react";
import { useContent } from "@/components/LocaleProvider";
import ContactForm from "@/components/ContactForm";
import Accent from "@/components/ui/Accent";
import { buttonClass, ButtonIcon, ExternalLink } from "@/components/ui/Button";
import { GithubIcon, LinkedinIcon, TelegramIcon } from "@/components/ui/icons";
import Reveal from "@/components/ui/Reveal";

/** Every way to reach the developer, as rows of links. Empty ones are left out. */
export function useContactLinks() {
  const { contact, ui } = useContent();
  return [
    { label: ui.contact.email, value: contact.email, href: `mailto:${contact.email}`, icon: <Mail size={18} aria-hidden="true" /> },
    contact.telegram && { label: "Telegram", value: contact.telegram.label, href: contact.telegram.href, icon: <TelegramIcon size={17} /> },
    contact.github && { label: "GitHub", value: contact.github.label, href: contact.github.href, icon: <GithubIcon size={17} /> },
    contact.linkedin && { label: "LinkedIn", value: contact.linkedin.label, href: contact.linkedin.href, icon: <LinkedinIcon size={16} /> },
    contact.phone && { label: ui.contact.phone, value: contact.phone.label, href: contact.phone.href, icon: <Phone size={17} aria-hidden="true" /> },
  ].filter((item): item is { label: string; value: string; href: string; icon: React.ReactElement } => !!item && !!item.value);
}

function CopyEmail() {
  const { contact, ui } = useContent();
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked: the email link next to it still works.
    }
  };
  return (
    <button
      type="button"
      onClick={copy}
      className="relative z-10 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line-strong text-muted transition-colors hover:border-fg hover:text-fg"
    >
      {copied ? <Check size={15} aria-hidden="true" className="text-accent-ink" /> : <Copy size={15} aria-hidden="true" />}
      <span className="sr-only" aria-live="polite">
        {copied ? ui.contact.copied : ui.contact.copy}
      </span>
    </button>
  );
}

export default function Contact() {
  const { contact, profile, ui } = useContent();
  const links = useContactLinks();

  return (
    <section id="contact" aria-labelledby="contact-title" className="section relative isolate overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_60%_50%_at_20%_20%,black,transparent)]" />
        <div className="absolute -top-40 -left-40 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,var(--glow),transparent_65%)]" />
      </div>

      <div className="wrap">
        <Reveal>
          <p className="eyebrow mb-5 flex items-center gap-3">
            <span className="text-accent-ink">05</span>
            <span className="h-px w-8 bg-line-strong" aria-hidden="true" />
            {ui.contact.label}
          </p>
          <h2 id="contact-title" className="max-w-[16ch] text-[clamp(2.6rem,7vw,6rem)] leading-[0.98] font-semibold tracking-[-0.055em] text-balance">
            <Accent text={contact.heading} />
          </h2>
          <p className="mt-7 max-w-[48ch] text-lg text-pretty text-muted">{contact.message}</p>
        </Reveal>

        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-5">
            <ul className="divide-y divide-line border-y border-line">
              {links.map((link) => {
                const external = link.href.startsWith("http");
                const Anchor = external ? ExternalLink : "a";
                return (
                  <li key={link.label} className="group relative flex items-center gap-4 py-4">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-bg-2 text-muted transition-colors duration-300 group-hover:bg-accent group-hover:text-on-accent">
                      {link.icon}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="eyebrow text-[0.66rem]">{link.label}</p>
                      <Anchor href={link.href} className="block truncate font-medium after:absolute after:inset-0">
                        {link.value}
                      </Anchor>
                    </div>
                    {link.href.startsWith("mailto:") ? (
                      <CopyEmail />
                    ) : (
                      <ArrowUpRight
                        size={18}
                        aria-hidden="true"
                        className="shrink-0 text-muted transition-[color,transform] duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg"
                      />
                    )}
                  </li>
                );
              })}
            </ul>

            {profile.cv && (
              <a href={profile.cv} download className={buttonClass("ghost", "mt-8")}>
                <ButtonIcon direction="down">
                  <Download size={16} aria-hidden="true" />
                </ButtonIcon>
                {ui.contact.resume}
              </a>
            )}
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
            <div className="card rounded-2xl p-6 sm:p-9">
              <h3 className="mb-7 text-xl font-semibold tracking-[-0.03em]">{ui.contact.formTitle}</h3>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
