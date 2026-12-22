"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { profile } from "@/data/portfolio";
import { useProFinish } from "@/lib/finishContext";

const LETTERS = ["J", "A", "S", "H", "U"] as const;

const HERO_CARDS = [
  {
    id: "sc360",
    index: "01 / 04",
    title: "StyleCraft 360",
    sub: "7-department KPI command center",
    bg: "#121215",
    fg: "#EDEAE3",
    pill: "#FF4518",
    baseRot: -3.5,
    metric: "46 Tests · Live",
  },
  {
    id: "craftlens",
    index: "02 / 04",
    title: "CraftLens",
    sub: "3-phase competitive intelligence",
    bg: "#C4F22E",
    fg: "#121212",
    pill: "#121212",
    baseRot: 2.5,
    metric: "16+ Normalized SKUs",
  },
  {
    id: "dj-finvault",
    index: "03 / 04",
    title: "DJ FinVault",
    sub: "IPO board & 67 calculators",
    bg: "#F8F7F4",
    fg: "#121212",
    pill: "#2541E8",
    baseRot: -2.2,
    metric: "9 IPO Registrars",
  },
  {
    id: "scpro",
    index: "04 / 04",
    title: "StyleCraft Pro",
    sub: "Cross-platform field rep PWA",
    bg: "#EA9253",
    fg: "#121212",
    pill: "#121212",
    baseRot: 3.2,
    metric: "Kotlin → Web PWA",
  },
] as const;

const MARQUEE_ITEMS = [
  "STYLECRAFT 360",
  "CRAFTLENS ENGINE",
  "DJ FINVAULT",
  "STYLECRAFT PRO PWA",
  "STYLECRAFTREACH",
  "FAU M.S. 3.88 GPA",
  "IJRASET PUBLISHED",
];

export default function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const lettersWrapRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [hoveredLetter, setHoveredLetter] = useState<number | null>(null);
  const prefersReduced = useReducedMotion();
  const { tokens } = useProFinish();

  useEffect(() => {
    if (prefersReduced || !rootRef.current) return;

    let cancelled = false;
    let revert: (() => void) | null = null;

    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ default: gsap }, { ScrollTrigger }]) => {
      if (cancelled || !rootRef.current) return;
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        // Letters spread outward & lift subtly on scroll while cards counter-drift
        gsap.to(".hero-letter-el", {
          y: (i) => (i % 2 === 0 ? -34 : -18),
          x: (i) => (i - 2) * 14,
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        gsap.to(".hero-card-el", {
          y: (i) => (i % 2 === 0 ? -56 : -74),
          rotate: (i) => (i % 2 === 0 ? -6 : 6),
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }, rootRef);

      ScrollTrigger.refresh();
      revert = () => ctx.revert();
    });

    return () => {
      cancelled = true;
      revert?.();
    };
  }, [prefersReduced]);

  const openModal = (id: string) => {
    window.dispatchEvent(new CustomEvent("open-project", { detail: id }));
  };

  const activeCard = HERO_CARDS[activeIdx];
  const extrusionShadow = `3px 1.5px 0 ${tokens.swatch}, 6px 3px 0 ${tokens.swatch}, 9px 4.5px 0 ${tokens.swatch}, 12px 6px 0 ${tokens.swatch}`;

  return (
    <header
      ref={rootRef}
      id="top"
      className="relative overflow-hidden bg-[#ECEBE6] pb-0 pt-[96px] text-[#121212] sm:pt-[108px]"
    >
      <div className="mx-auto max-w-[1220px] px-4 sm:px-7">
        {/* Centered Monospace Eyebrow */}
        <motion.p
          initial={prefersReduced ? false : { y: 12 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-center font-mono-label text-[11.5px] uppercase tracking-[0.14em] text-[#5D5C57] sm:text-[13px]"
        >
          {profile.name} · AI ENGINEER AT STYLECRAFTUS · FLORIDA, US
        </motion.p>

        {/* Accessible screen-reader primary heading */}
        <h1 className="sr-only">
          {profile.name} — {profile.role}
        </h1>

        {/* Desktop & Tablet Monumental J A S H U + Interleaved Animated Cards */}
        <div
          ref={lettersWrapRef}
          className="relative mx-auto mt-10 hidden items-center justify-center md:flex md:py-4"
        >
          <div className="flex items-center justify-center">
            {LETTERS.map((letter, idx) => {
              const card = HERO_CARDS[idx];
              const isLetterHovered = hoveredLetter === idx;
              return (
                <div key={letter} className="flex items-center">
                  <motion.span
                    aria-hidden
                    onMouseEnter={() => setHoveredLetter(idx)}
                    onMouseLeave={() => setHoveredLetter(null)}
                    initial={prefersReduced ? false : { y: 42, scale: 0.92 }}
                    animate={{
                      y: isLetterHovered ? -10 : 0,
                      scale: isLetterHovered ? 1.05 : 1,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 340,
                      damping: 22,
                      delay: prefersReduced ? 0 : idx * 0.05,
                    }}
                    className="hero-letter-el cursor-default select-none font-display text-[clamp(96px,12.5vw,176px)] font-extrabold leading-[0.82] tracking-[-0.04em]"
                    style={{ color: "#121212", textShadow: extrusionShadow }}
                  >
                    {letter}
                  </motion.span>

                  {card && (
                    <motion.button
                      type="button"
                      onMouseEnter={() => setActiveIdx(idx)}
                      onFocus={() => setActiveIdx(idx)}
                      onClick={() => openModal(card.id)}
                      initial={prefersReduced ? false : { y: 48, rotate: card.baseRot * 2, scale: 0.88 }}
                      animate={{ y: 0, rotate: card.baseRot, scale: 1 }}
                      whileHover={prefersReduced ? undefined : { y: -14, rotate: 0, scale: 1.06 }}
                      whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                      transition={{
                        type: "spring",
                        stiffness: 320,
                        damping: 22,
                        delay: prefersReduced ? 0 : 0.08 + idx * 0.07,
                      }}
                      className="hero-card-el group relative z-10 -mx-2.5 flex h-[196px] w-[132px] shrink-0 flex-col justify-between rounded-[6px] border-4 border-white p-3 text-left shadow-[0_18px_36px_rgba(18,18,18,0.18)] hover:z-30 lg:-mx-3 lg:h-[234px] lg:w-[156px]"
                      style={{ backgroundColor: card.bg, color: card.fg }}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-mono-label text-[9.5px] uppercase opacity-75">
                          {card.index}
                        </span>
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: card.pill }}
                          aria-hidden
                        />
                      </div>

                      <div>
                        <span className="block font-display text-[17px] font-bold leading-tight lg:text-[20px]">
                          {card.title}
                        </span>
                        <span className="mt-1 block text-[11px] leading-snug opacity-80">
                          {card.sub}
                        </span>
                      </div>

                      <div className="flex items-center justify-between border-t border-current/15 pt-2">
                        <span className="font-mono-label text-[9.5px] font-semibold">
                          {card.metric}
                        </span>
                        <span
                          aria-hidden
                          className="text-[12px] font-bold transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        >
                          ↗
                        </span>
                      </div>
                    </motion.button>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile Monumental Wordmark + Clean 2x2 Interactive Project Cards */}
        <div className="mt-7 md:hidden">
          <motion.div
            initial={prefersReduced ? false : { y: 20, scale: 0.96 }}
            animate={{ y: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 280, damping: 24 }}
            className="flex justify-center"
          >
            <span
              aria-hidden
              className="select-none font-display text-[76px] font-extrabold leading-[0.85] tracking-[-0.04em]"
              style={{ color: "#121212", textShadow: extrusionShadow }}
            >
              JASHU
            </span>
          </motion.div>

          <div className="mt-7 grid grid-cols-2 gap-3">
            {HERO_CARDS.map((card, idx) => (
              <motion.button
                key={card.id}
                type="button"
                whileTap={prefersReduced ? undefined : { scale: 0.96 }}
                onClick={() => {
                  setActiveIdx(idx);
                  openModal(card.id);
                }}
                className="flex min-h-[126px] flex-col justify-between rounded-xl border-2 border-white p-3.5 text-left shadow-[0_10px_24px_rgba(18,18,18,0.1)]"
                style={{ backgroundColor: card.bg, color: card.fg }}
              >
                <span className="font-mono-label text-[10px] opacity-75">{card.index}</span>
                <div>
                  <span className="block font-display text-[16px] font-bold leading-tight">
                    {card.title}
                  </span>
                  <span className="mt-1 block text-[11px] leading-snug opacity-80">{card.sub}</span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Crisp Statement Below Hero Wordmark */}
        <p className="mx-auto mt-10 max-w-[660px] text-center font-display text-[clamp(22px,2.9vw,34px)] font-semibold leading-[1.18] tracking-[-0.025em] text-[#121212]">
          I build AI platforms, ML models and dashboards for teams that ship every week.
        </p>

        {/* Bottom 3-Zone Caption (AnimatePresence transition) + Primary CTA Bar */}
        <div className="mt-10 grid grid-cols-1 items-center gap-6 border-t border-[#121212]/15 py-6 md:grid-cols-[1fr_auto_1fr]">
          <div className="min-h-[46px] overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCard.id}
                initial={prefersReduced ? false : { y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={prefersReduced ? undefined : { y: -10, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <b className="block font-display text-[18px] font-bold text-[#121212]">
                  {activeCard.title}
                </b>
                <span className="font-mono-label text-[12px] text-[#5D5C57]">
                  {activeCard.index} · {activeCard.sub}
                </span>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex flex-wrap items-center justify-start gap-4 md:justify-center">
            <motion.a
              href="#work"
              whileHover={prefersReduced ? undefined : { y: -2, scale: 1.02 }}
              whileTap={prefersReduced ? undefined : { scale: 0.98 }}
              className="group inline-flex items-center gap-3 rounded-full bg-[#121212] py-2 pl-5 pr-2 text-[14px] font-semibold text-[#ECEBE6]"
            >
              <span>See selected work</span>
              <span
                className="grid h-8 w-8 place-items-center rounded-full text-[15px] text-white transition-transform duration-200 group-hover:translate-x-0.5"
                style={{ backgroundColor: tokens.swatch }}
                aria-hidden
              >
                →
              </span>
            </motion.a>

            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[14px] font-semibold text-[#121212] underline underline-offset-4 hover:opacity-75"
            >
              Download CV
            </a>
          </div>

          <div className="hidden text-right font-mono-label text-[12px] text-[#5D5C57] md:block">
            M.S. FAU (3.88 GPA) · 10 LIVE SYSTEMS
          </div>
        </div>
      </div>

      {/* Continuous Kinetic Editorial Ticker Strip (gojett rhythm) */}
      <div className="mt-4 overflow-hidden border-y border-[#121212] bg-[#121212] py-3 text-[#ECEBE6]" aria-hidden>
        <div className="hero-marquee flex w-max items-center gap-8 whitespace-nowrap font-mono-label text-[12px] uppercase tracking-[0.16em]">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="inline-flex items-center gap-8">
              <span>{item}</span>
              <span style={{ color: tokens.swatch }}>▪</span>
            </span>
          ))}
        </div>
      </div>
    </header>
  );
}
