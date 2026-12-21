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

      {/* Left: name, status, tagline */}
      <div className="absolute top-1/2 left-[6%] w-[50%] -translate-y-1/2">
        <span className="inline-flex items-center gap-[1cqw] rounded-full border border-white/15 bg-white/10 px-[1.6cqw] py-[0.6cqw] text-[1.6cqw] tracking-[0.08em] uppercase">
          <span className="relative grid h-[1.2cqw] w-[1.2cqw] place-items-center">
            {!reduce && (
              <motion.span
                className="absolute inset-0 rounded-full border border-[#ffc95c]"
                animate={{ scale: [1, 2.6], opacity: [0.9, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }}
              />
            )}
            <span className="h-full w-full rounded-full bg-[#ffc95c] shadow-[0_0_1.5cqw_#ffc95c]" />
          </span>
          {t.badge}
        </span>
        <p className="mt-[2.5cqw] bg-[linear-gradient(90deg,#fff,#b9a7ff_55%,#5fe0f5)] bg-clip-text text-[9.5cqw] leading-none font-extrabold tracking-[-0.04em] text-transparent">
          ORVEX
        </p>
        <p className="mt-[2cqw] text-[2.4cqw] leading-snug text-[#cfc8ff]">{t.tagline}</p>
        {/* Build panel: what is done and what is still being worked on */}
        <div className="mt-[2.6cqw] rounded-[1.6cqw] border border-white/15 bg-black/25 p-[1.8cqw] backdrop-blur-sm">
          <div className="flex items-baseline justify-between text-[1.5cqw]">
            <span className="tracking-[0.08em] text-[#cfc8ff] uppercase">{t.ready}</span>
            <span className="font-semibold text-[#c6f36a]">{t.stagesDone}</span>
          </div>
          <div className="mt-[1cqw] h-[1.3cqw] overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="orvex-stripes h-full rounded-full bg-[linear-gradient(90deg,#8b6bff,#5fe0f5,#c6f36a)]"
              initial={{ width: reduce ? "80%" : "0%" }}
              whileInView={{ width: "80%" }}
              viewport={{ once: true }}
              transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            />
          </div>
          <ul className="mt-[1.4cqw] flex flex-wrap gap-[0.8cqw] text-[1.45cqw]">
            {t.stages.map((stage, i) => (
              <motion.li
                key={stage}
                initial={reduce ? false : { opacity: 0, y: 6 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.5 + i * 0.35 }}
                className="flex items-center gap-[0.6cqw] rounded-full border border-[#c6f36a]/30 bg-[#c6f36a]/10 py-[0.4cqw] pr-[1.1cqw] pl-[0.5cqw]"
              >
                <span className="grid h-[1.9cqw] w-[1.9cqw] place-items-center rounded-full bg-[#c6f36a] text-[1.2cqw] font-bold text-[#111310]">✓</span>
                {stage}
              </motion.li>
            ))}
            <motion.li
              initial={reduce ? false : { opacity: 0, y: 6 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.5 + t.stages.length * 0.35 }}
              className="flex items-center gap-[0.6cqw] rounded-full border border-dashed border-[#ffc95c]/60 bg-[#ffc95c]/10 py-[0.4cqw] pr-[1.1cqw] pl-[0.5cqw] text-[#ffe2a3]"
            >
              <motion.span
                aria-hidden="true"
                className="h-[1.9cqw] w-[1.9cqw] rounded-full border-[0.3cqw] border-[#ffc95c] border-t-transparent"
                animate={reduce ? undefined : { rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              />
              <span className="orvex-shimmer">{t.launch}…</span>
            </motion.li>
          </ul>
        </div>
      </div>

      {/* Right: the phone with the chat */}
      <div className="absolute top-[7%] right-[5%] bottom-[7%] flex w-[37%] flex-col rounded-[4cqw] border border-white/15 bg-[#17132f] p-[2cqw] shadow-[0_3cqw_8cqw_#000a,0_0_6cqw_#6b4dff55]">
        <div className="flex items-center gap-[1.2cqw] border-b border-white/10 pb-[1.6cqw]">
          <span className="grid h-[4.4cqw] w-[4.4cqw] place-items-center rounded-full bg-[conic-gradient(#8b6bff,#3fd2f0,#8b6bff)] text-[2cqw] font-extrabold">O</span>
          <span className="leading-tight">
            <b className="block text-[1.9cqw]">ORVEX</b>
            <small className="text-[1.4cqw] text-[#8fe3f5]">{t.bot}</small>
          </span>
        </div>

        <div className="flex flex-1 flex-col justify-end gap-[1.3cqw] pt-[1.5cqw] text-[1.55cqw] leading-[1.5]">
          <AnimatePresence>
            {step >= 1 && (
              <motion.div
                key="paid"
                {...pop}
                className="ml-auto max-w-[80%] rounded-[1.6cqw] rounded-br-[0.4cqw] bg-[linear-gradient(135deg,#6b4dff,#3a8bf0)] px-[1.6cqw] py-[1.1cqw]"
              >
                {t.paid}
              </motion.div>
            )}
            {step === 2 && (
              <motion.div key="typing" {...pop} className="flex w-fit gap-[0.6cqw] rounded-[1.6cqw] rounded-bl-[0.4cqw] bg-[#241e47] px-[1.8cqw] py-[1.4cqw]">
                {[0, 1, 2].map((i) => (
                  <motion.span
                    key={i}
                    className="h-[0.9cqw] w-[0.9cqw] rounded-full bg-[#b9b2e6]"
                    animate={{ y: [0, -4, 0], opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }}
                  />
                ))}
              </motion.div>
            )}
            {step >= 3 && (
              <motion.div key="ok" {...pop} className="max-w-[92%] rounded-[1.6cqw] rounded-bl-[0.4cqw] bg-[#241e47] px-[1.6cqw] py-[1.2cqw]">
                <b className="mb-[0.4cqw] block text-[1.7cqw]">{t.title}</b>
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
                  className="rounded-[1.2cqw] border border-white/15 bg-white/[0.07] py-[1.1cqw] text-center font-semibold"
                >
                  {label}
                </motion.div>
              ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
