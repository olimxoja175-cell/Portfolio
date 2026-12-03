"use client";

import { withBase } from "@/lib/base-path";
import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, LoaderCircle } from "lucide-react";
import { useContent } from "@/components/LocaleProvider";
import { buttonClass, ButtonIcon } from "@/components/ui/Button";

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent" }
  | { kind: "mail" }
  | { kind: "error"; code: string };

/**
 * Sends the message through /api/contact. If the server has no delivery
 * channel configured yet, it falls back to opening the visitor's email app
 * with the message already filled in, so the form is never a dead end.
 */
export default function ContactForm() {
  const { contact, ui } = useContent();
  const text = ui.form;
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setStatus({ kind: "sending" });

    try {
      const res = await fetch(withBase("/api/contact"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; code?: string };

      if (res.ok && body.ok) {
        form.reset();
        setStatus({ kind: "sent" });
        return;
      }
      if (body.code === "not_configured") {
        const subject = encodeURIComponent(`${text.subject} ${data.name}`);
        const mailBody = encodeURIComponent(`${data.message}\n\n${data.name}\n${data.email}`);
        window.location.href = `mailto:${contact.email}?subject=${subject}&body=${mailBody}`;
        setStatus({ kind: "mail" });
        return;
      }
      setStatus({ kind: "error", code: body.code ?? "generic" });
    } catch {
      setStatus({ kind: "error", code: "network" });
    }
  };

  const sending = status.kind === "sending";

  return (
    <form onSubmit={onSubmit} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="eyebrow mb-2 block text-[0.68rem]">
            {text.name}
          </label>
          <input id="contact-name" name="name" required maxLength={100} autoComplete="name" placeholder={text.namePlaceholder} className="field" />
        </div>
        <div>
          <label htmlFor="contact-email" className="eyebrow mb-2 block text-[0.68rem]">
            {text.email}
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            maxLength={200}
            autoComplete="email"
            placeholder={text.emailPlaceholder}
            className="field"
          />
        </div>
      </div>
      <div>
        <label htmlFor="contact-message" className="eyebrow mb-2 block text-[0.68rem]">
          {text.message}
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          minLength={10}
          maxLength={4000}
          rows={4}
          placeholder={text.messagePlaceholder}
          className="field resize-y"
        />
      </div>

      {/* Hidden from people; bots that fill it are ignored by the server */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-company">Company</label>
        <input id="contact-company" name="company" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="mt-2 flex flex-wrap items-center gap-5">
        <button type="submit" disabled={sending} className={buttonClass("primary")}>
          {sending ? text.sending : text.send}
          <ButtonIcon>
            {sending ? <LoaderCircle size={16} className="animate-spin" aria-hidden="true" /> : <ArrowUpRight size={16} aria-hidden="true" />}
          </ButtonIcon>
        </button>

        <div aria-live="polite" className="min-h-6 flex-1 text-[0.92rem]">
          <AnimatePresence mode="wait">
            {status.kind === "sent" && (
              <motion.p
                key="sent"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-2 text-accent-ink"
              >
                <Check size={16} aria-hidden="true" /> {text.sent}
              </motion.p>
            )}
            {status.kind === "mail" && (
              <motion.p key="mail" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-muted">
                {text.mail} {contact.email}
              </motion.p>
            )}
            {status.kind === "error" && (
              <motion.p key="error" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-[#e5484d]">
                {text.errors[status.code as keyof typeof text.errors] ?? text.errors.generic}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </form>
  );
}
