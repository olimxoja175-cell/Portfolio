"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowUp, ArrowUpRight, Check, Copy, Download } from "lucide-react";
import { gsap, useGSAP, DESKTOP_MOTION } from "@/lib/gsap";
import { scrollToTarget } from "@/lib/lenis";
import ContactForm from "@/components/ContactForm";
import { useContent } from "@/components/LocaleProvider";
import LocalTime, { CurrentYear } from "@/components/ui/LocalTime";
import Magnetic from "@/components/ui/Magnetic";
import Reveal from "@/components/ui/Reveal";
import SampleTag from "@/components/ui/SampleTag";
import TextReveal from "@/components/ui/TextReveal";

export default function Contact() {
  const { contact, fullName, profile, ui } = useContent();
  const links = [
    ...(contact.telegram ? [{ name: "Telegram", ...contact.telegram }] : []),
    ...(contact.github ? [{ name: "GitHub", ...contact.github }] : []),
    ...(contact.linkedin ? [{ name: "LinkedIn", ...contact.linkedin }] : []),
  ];
  const root = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);

  /* The closing panel rises over the page with a slight counter-movement inside. */
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(DESKTOP_MOTION, () => {
        gsap.from(".contact-inner", {
          y: -160,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "top top", scrub: true },
        });
        gsap.fromTo(
          ".contact-cta",
          { x: 90 },
          { x: -40, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom bottom", scrub: true } },
        );
      });
    },
    { scope: root },
  );

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${contact.email}`;
    }
  };

  return (
    <section ref={root} id="contact" className="relative overflow-hidden inverse bg-bg text-fg">
      <div className="contact-inner wrap pt-[calc(16vh+6rem)] md:pt-[calc(16vh+9rem)]">
        <div className="label mb-10 flex items-center gap-3 text-muted">
          <span className="h-px w-8 bg-muted" aria-hidden="true" />
          {ui.contact.label}
          <SampleTag show={contact.sample} className="ml-2" />
        </div>

        <div className="flex items-start gap-5 md:gap-8">
          <span className="relative mt-[0.12em] grid h-[clamp(3.25rem,7.5vw,7.5rem)] w-[clamp(3.25rem,7.5vw,7.5rem)] shrink-0 place-items-center overflow-hidden rounded-full bg-surface-2">
            {profile.portrait ? (
              <Image
                src={profile.portrait}
                alt=""
                fill
                sizes="8rem"
                unoptimized={profile.portrait.includes("/media/")}
                className="origin-[50%_30%] scale-[1.9] object-cover object-top"
              />
            ) : (
              <span className="keep-latin font-display text-[clamp(1.5rem,3.4vw,3.5rem)] font-medium" aria-hidden="true">
                {profile.firstName.charAt(0)}
              </span>
            )}
          </span>
          <TextReveal
            as="h2"
            text={contact.heading}
            className="max-w-[15ch] font-display text-[clamp(2.5rem,8vw,8.5rem)] leading-[0.98] font-medium tracking-[-0.045em]"
          />
        </div>

        {/* The rule with the round button riding on it */}
        <div className="relative mt-20 border-t border-line md:mt-28">
          <div className="contact-cta absolute top-0 right-[6%] -translate-y-1/2 md:right-[14%]">
            <Magnetic strength={0.45}>
              <a
                href="#contact-form"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget("#contact-form");
                }}
                className="fill-btn fill-fg grid h-32 w-32 place-items-center rounded-full bg-accent text-center text-bg md:h-44 md:w-44"
              >
                <span className="px-4 text-[1.0625rem] leading-tight">{ui.hero.contact}</span>
              </a>
            </Magnetic>
          </div>
        </div>

        <ul className="mt-24 flex flex-col gap-4 md:mt-20 md:flex-row md:flex-wrap">
          <li>
            <Magnetic strength={0.25} className="max-md:block">
              <a href={`mailto:${contact.email}`} className="fill-btn block rounded-full border border-line px-9 py-6 text-center text-[1.0625rem]">
                {contact.email}
              </a>
            </Magnetic>
          </li>
          {contact.phone && (
            <li>
              <Magnetic strength={0.25} className="max-md:block">
                <a href={contact.phone.href} className="fill-btn block rounded-full border border-line px-9 py-6 text-center text-[1.0625rem]">
                  {contact.phone.label}
                </a>
              </Magnetic>
            </li>
          )}
        </ul>

        <div id="contact-form" className="mt-24 grid scroll-mt-28 gap-16 md:mt-36 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-5">
            <p className="max-w-[44ch] text-xl leading-snug text-fg/85">{contact.message}</p>

            <div className="mt-10">
              <p className="label mb-3 text-muted">{ui.contact.email}</p>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={`mailto:${contact.email}`}
                  className="link-line font-display text-[clamp(1.5rem,3vw,2.5rem)] leading-tight font-medium tracking-tight break-all"
                >
                  {contact.email}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="label inline-flex items-center gap-2 rounded-full border border-line px-3.5 py-2 transition-colors duration-300 hover:border-accent hover:text-accent"
                >
                  {copied ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
                  <span aria-live="polite">{copied ? ui.contact.copied : ui.contact.copy}</span>
                </button>
              </div>
            </div>

            <ul className="mt-10 border-t border-line">
              {links.map((link) => (
                <li key={link.name} className="border-b border-line">
                  <a
                    href={link.href}
                    {...(link.href.startsWith("tel:") ? {} : { target: "_blank", rel: "noreferrer" })}
                    className="group flex items-center justify-between gap-6 py-4">
                    <span className="label w-24 text-muted">{link.name}</span>
                    <span className="flex-1 text-lg transition-transform duration-500 ease-(--ease-out-expo) group-hover:translate-x-2">
                      {link.label}
                    </span>
                    <ArrowUpRight
                      size={18}
                      aria-hidden="true"
                      className="text-muted transition-[transform,color] duration-500 ease-(--ease-out-expo) group-hover:rotate-45 group-hover:text-accent"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
            <ContactForm />
          </Reveal>
        </div>

        <footer className="mt-24 flex flex-col gap-6 border-t border-line py-8 md:mt-36 md:flex-row md:items-center md:justify-between">
          <p className="label text-muted">
            © <CurrentYear /> {fullName} · {profile.location} · <LocalTime />
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={profile.cv}
              download
              className="label inline-flex items-center gap-2 rounded-full border border-line px-4 py-2.5 transition-colors duration-300 hover:bg-fg hover:text-bg"
            >
              {ui.contact.downloadResume} <Download size={13} aria-hidden="true" />
            </a>
            <Magnetic strength={0.3}>
              <button
                type="button"
                onClick={() => scrollToTarget(0)}
                className="label inline-flex items-center gap-2 rounded-full border border-line px-4 py-2.5 transition-colors duration-300 hover:bg-fg hover:text-bg"
              >
                {ui.contact.backToTop} <ArrowUp size={13} aria-hidden="true" />
              </button>
            </Magnetic>
          </div>
        </footer>
      </div>
    </section>
  );
}
