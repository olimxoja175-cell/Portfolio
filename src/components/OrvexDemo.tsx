"use client";

import { useEffect, useRef, useState } from "react";
import { animate, AnimatePresence, motion, useInView, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { useContent } from "@/components/LocaleProvider";

/**
 * Live cover for the ORVEX project (still in progress): a build panel with the stages done so far,
 * and a little Telegram chat that plays itself on a loop —
 * the user pays, the bot "types", confirms the payment and the balance counts up.
 * Sizes use container units (cqw), so it scales with the card.
 */

const TEXT = {
  uz: {
    badge: "Jarayonda",
    tagline: "O‘yin hisobini bir necha daqiqada to‘ldiring: to‘lov avtomatik tasdiqlanadi.",
    paid: "💳 Kartaga 25 000 so‘m o‘tkazdim",
    title: "✅ To‘lovingiz tasdiqlandi!",
    sum: "💰 Summa: 25 000 so‘m",
    type: "💳 To‘lov turi: Karta",
    balance: "👛 Balans:",
    currency: "so‘m",
    thanks: "Xaridingiz uchun rahmat!",
    shop: "🎮 Do‘konni ochish ↗",
    topup: "👛 Balansni to‘ldirish",
    bot: "bot",
    ready: "Tayyorlik",
    stagesDone: "4/5 bosqich tayyor",
    stages: ["Bot", "To‘lovlar", "Mini App", "Admin panel"],
    launch: "Ishga tushirish",
  },
  en: {
    badge: "In progress",
    tagline: "Top up a game account in minutes: payments are confirmed automatically.",
    paid: "💳 I sent 25,000 UZS to the card",
    title: "✅ Payment confirmed!",
    sum: "💰 Amount: 25,000 UZS",
    type: "💳 Method: Card",
    balance: "👛 Balance:",
    currency: "UZS",
    thanks: "Thank you for your purchase!",
    shop: "🎮 Open the shop ↗",
    topup: "👛 Top up balance",
    bot: "bot",
    ready: "Build progress",
    stagesDone: "4 of 5 stages done",
    stages: ["Bot", "Payments", "Mini App", "Admin panel"],
    launch: "Launch",
  },
  ru: {
    badge: "В разработке",
    tagline: "Пополните игровой счёт за пару минут: оплата подтверждается автоматически.",
    paid: "💳 Перевёл 25 000 сум на карту",
    title: "✅ Оплата подтверждена!",
    sum: "💰 Сумма: 25 000 сум",
    type: "💳 Способ: Карта",
    balance: "👛 Баланс:",
    currency: "сум",
    thanks: "Спасибо за покупку!",
    shop: "🎮 Открыть магазин ↗",
    topup: "👛 Пополнить баланс",
    bot: "бот",
    ready: "Готовность",
    stagesDone: "4 из 5 этапов готовы",
    stages: ["Бот", "Платежи", "Mini App", "Админка"],
    launch: "Запуск",
  },
} as const;


/** Steps of one loop and how long each one stays on screen (ms). */
const STEPS = [700, 1100, 1300, 900, 3200];

const pop = {
  initial: { opacity: 0, y: 10, scale: 0.96 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, transition: { duration: 0.25 } },
  transition: { type: "spring", stiffness: 320, damping: 26 },
} as const;

export default function OrvexDemo() {
  const { locale } = useContent();
  const t = TEXT[locale as keyof typeof TEXT] ?? TEXT.uz;
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "0px 0px -10% 0px" });
  const [playing, setStep] = useState(0);
  // With reduced motion the finished chat is shown and nothing moves.
  const step = reduce ? 5 : playing;
  const balance = useMotionValue(0);
  const balanceText = useTransform(balance, (v) => Math.round(v).toLocaleString("ru-RU").replace(/,/g, " "));

  // Play the chat while the card is visible; with reduced motion show the finished chat.
  useEffect(() => {
    if (reduce || !inView) return;
    const timer = window.setTimeout(() => setStep((s) => (s >= STEPS.length ? 0 : s + 1)), step >= STEPS.length ? 400 : STEPS[step]);
    return () => window.clearTimeout(timer);
  }, [step, inView, reduce]);

  // Count the balance up when the confirmation arrives; reset when the loop restarts.
  useEffect(() => {
    if (reduce) {
      balance.set(25000);
      return;
    }
    if (step === 3) {
      const controls = animate(balance, 25000, { duration: 1.1, ease: [0.16, 1, 0.3, 1] });
      return () => controls.stop();
    }
    if (step === 0) balance.set(0);
  }, [step, reduce, balance]);

  return (
    <div
      ref={ref}
      className="absolute inset-0 overflow-hidden text-[#ece9ff] [container-type:inline-size]"
      style={{
        background:
          "radial-gradient(circle at 18% 28%, #5b3fd6 0, transparent 48%), radial-gradient(circle at 88% 85%, #1fb6d6 0, transparent 42%), #0d0a1f",
      }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage: "linear-gradient(#ffffff0d 1px, transparent 1px), linear-gradient(90deg, #ffffff0d 1px, transparent 1px)",
          backgroundSize: "4cqw 4cqw",
        }}
      />

      <div className="orvex-u absolute inset-0">
      {/* Left: name, status, tagline */}
      <div className="orvex-left absolute top-1/2 left-[6%] w-[50%] -translate-y-1/2">
        <span className="inline-flex items-center gap-[calc(var(--u)*1)] rounded-full border border-white/15 bg-white/10 px-[calc(var(--u)*1.6)] py-[calc(var(--u)*0.6)] text-[calc(var(--u)*1.6)] tracking-[0.08em] uppercase">
          <span className="relative grid h-[calc(var(--u)*1.2)] w-[calc(var(--u)*1.2)] place-items-center">
            {!reduce && (
              <motion.span
                className="absolute inset-0 rounded-full border border-[#ffc95c]"
                animate={{ scale: [1, 2.6], opacity: [0.9, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }}
              />
            )}
            <span className="h-full w-full rounded-full bg-[#ffc95c] shadow-[0_0_calc(var(--u)*1.5)_#ffc95c]" />
          </span>
          {t.badge}
        </span>
        <p className="mt-[calc(var(--u)*2.5)] bg-[linear-gradient(90deg,#fff,#b9a7ff_55%,#5fe0f5)] bg-clip-text text-[calc(var(--u)*9.5)] leading-none font-extrabold tracking-[-0.04em] text-transparent">
          ORVEX
        </p>
        <p className="orvex-tagline mt-[calc(var(--u)*2)] text-[calc(var(--u)*2.4)] leading-snug text-[#cfc8ff]">{t.tagline}</p>
        {/* Build panel: what is done and what is still being worked on */}
        <div className="mt-[calc(var(--u)*2.6)] rounded-[calc(var(--u)*1.6)] border border-white/15 bg-black/25 p-[calc(var(--u)*1.8)] backdrop-blur-sm">
          <div className="flex items-baseline justify-between text-[calc(var(--u)*1.5)]">
            <span className="tracking-[0.08em] text-[#cfc8ff] uppercase">{t.ready}</span>
            <span className="font-semibold text-[#c6f36a]">{t.stagesDone}</span>
          </div>
          <div className="mt-[calc(var(--u)*1)] h-[calc(var(--u)*1.3)] overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="orvex-stripes h-full rounded-full bg-[linear-gradient(90deg,#8b6bff,#5fe0f5,#c6f36a)]"
              initial={{ width: reduce ? "80%" : "0%" }}
              whileInView={{ width: "80%" }}
              viewport={{ once: true }}
              transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            />
          </div>
          <ul className="mt-[calc(var(--u)*1.4)] flex flex-wrap gap-[calc(var(--u)*0.8)] text-[calc(var(--u)*1.45)]">
            {t.stages.map((stage, i) => (
              <motion.li
                key={stage}
                initial={reduce ? false : { opacity: 0, y: 6 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.5 + i * 0.35 }}
                className="flex items-center gap-[calc(var(--u)*0.6)] rounded-full border border-[#c6f36a]/30 bg-[#c6f36a]/10 py-[calc(var(--u)*0.4)] pr-[calc(var(--u)*1.1)] pl-[calc(var(--u)*0.5)]"
              >
                <span className="grid h-[calc(var(--u)*1.9)] w-[calc(var(--u)*1.9)] place-items-center rounded-full bg-[#c6f36a] text-[calc(var(--u)*1.2)] font-bold text-[#111310]">✓</span>
                {stage}
              </motion.li>
            ))}
            <motion.li
              initial={reduce ? false : { opacity: 0, y: 6 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.5 + t.stages.length * 0.35 }}
              className="flex items-center gap-[calc(var(--u)*0.6)] rounded-full border border-dashed border-[#ffc95c]/60 bg-[#ffc95c]/10 py-[calc(var(--u)*0.4)] pr-[calc(var(--u)*1.1)] pl-[calc(var(--u)*0.5)] text-[#ffe2a3]"
            >
              <motion.span
                aria-hidden="true"
                className="h-[calc(var(--u)*1.9)] w-[calc(var(--u)*1.9)] rounded-full border-[calc(var(--u)*0.3)] border-[#ffc95c] border-t-transparent"
                animate={reduce ? undefined : { rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              />
              <span className="orvex-shimmer">{t.launch}…</span>
            </motion.li>
          </ul>
        </div>
      </div>

      {/* Right: the phone with the chat */}
      <div className="orvex-phone absolute top-[7%] right-[5%] bottom-[7%] flex w-[37%] flex-col rounded-[calc(var(--u)*4)] border border-white/15 bg-[#17132f] p-[calc(var(--u)*2)] shadow-[0_calc(var(--u)*3)_calc(var(--u)*8)_#000a,0_0_calc(var(--u)*6)_#6b4dff55]">
        <div className="flex items-center gap-[calc(var(--u)*1.2)] border-b border-white/10 pb-[calc(var(--u)*1.6)]">
          <span className="grid h-[calc(var(--u)*4.4)] w-[calc(var(--u)*4.4)] place-items-center rounded-full bg-[conic-gradient(#8b6bff,#3fd2f0,#8b6bff)] text-[calc(var(--u)*2)] font-extrabold">O</span>
          <span className="leading-tight">
            <b className="block text-[calc(var(--u)*1.9)]">ORVEX</b>
            <small className="text-[calc(var(--u)*1.4)] text-[#8fe3f5]">{t.bot}</small>
          </span>
        </div>

        <div className="flex flex-1 flex-col justify-end gap-[calc(var(--u)*1.3)] pt-[calc(var(--u)*1.5)] text-[calc(var(--u)*1.55)] leading-[1.5]">
          <AnimatePresence>
            {step >= 1 && (
              <motion.div
                key="paid"
                {...pop}
                className="ml-auto max-w-[80%] rounded-[calc(var(--u)*1.6)] rounded-br-[calc(var(--u)*0.4)] bg-[linear-gradient(135deg,#6b4dff,#3a8bf0)] px-[calc(var(--u)*1.6)] py-[calc(var(--u)*1.1)]"
              >
                {t.paid}
              </motion.div>
            )}
            {step === 2 && (
              <motion.div key="typing" {...pop} className="flex w-fit gap-[calc(var(--u)*0.6)] rounded-[calc(var(--u)*1.6)] rounded-bl-[calc(var(--u)*0.4)] bg-[#241e47] px-[calc(var(--u)*1.8)] py-[calc(var(--u)*1.4)]">
                {[0, 1, 2].map((i) => (
                  <motion.span
                    key={i}
                    className="h-[calc(var(--u)*0.9)] w-[calc(var(--u)*0.9)] rounded-full bg-[#b9b2e6]"
                    animate={{ y: [0, -4, 0], opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }}
                  />
                ))}
              </motion.div>
            )}
            {step >= 3 && (
              <motion.div key="ok" {...pop} className="max-w-[92%] rounded-[calc(var(--u)*1.6)] rounded-bl-[calc(var(--u)*0.4)] bg-[#241e47] px-[calc(var(--u)*1.6)] py-[calc(var(--u)*1.2)]">
                <b className="mb-[calc(var(--u)*0.4)] block text-[calc(var(--u)*1.7)]">{t.title}</b>
                {t.sum}
                <br />
                {t.type}
                <br />
                {t.balance} <motion.span className="font-semibold text-[#c6f36a] tabular-nums">{balanceText}</motion.span> {t.currency}
                <br />
                <span className="text-[#b9b2e6]">{t.thanks}</span>
              </motion.div>
            )}
            {step >= 4 &&
              [t.shop, t.topup].map((label, i) => (
                <motion.div
                  key={label}
                  {...pop}
                  transition={{ ...pop.transition, delay: i * 0.12 }}
                  className="rounded-[calc(var(--u)*1.2)] border border-white/15 bg-white/[0.07] py-[calc(var(--u)*1.1)] text-center font-semibold"
                >
                  {label}
                </motion.div>
              ))}
          </AnimatePresence>
        </div>
      </div>
      </div>
    </div>
  );
}
