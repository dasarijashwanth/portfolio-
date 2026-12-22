"use client";
import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import Roll from "@/components/ui/Roll";
import { profile } from "@/data/portfolio";
import { useProFinish } from "@/lib/finishContext";

const LETTERS = ["J", "A", "S", "H", "U"] as const;

const HERO_CARDS = [
  {
    id: "sc360",
    index: "01 / 04",
    title: "StyleCraft 360",
    sub: "Executive KPI dashboard",
    bg: "#121215",
    fg: "#EDEAE3",
    pill: "#FF4518",
    baseRot: -3.5,
    depth: 14,
  },
  {
    id: "craftlens",
    index: "02 / 04",
    title: "CraftLens",
    sub: "Competitive intel engine",
    bg: "#C4F22E",
    fg: "#121212",
    pill: "#121212",
    baseRot: 2.5,
    depth: -12,
  },
  {
    id: "dj-finvault",
    index: "03 / 04",
    title: "DJ FinVault",
    sub: "IPO board & 67 calculators",
    bg: "#FAFAF8",
    fg: "#121212",
    pill: "#2541E8",
    baseRot: -2.2,
    depth: 12,
  },
  {
    id: "scpro",
    index: "04 / 04",
    title: "StyleCraft Pro",
    sub: "Cross-platform field PWA",
    bg: "#EA9253",
    fg: "#121212",
    pill: "#121212",
    baseRot: 3.2,
    depth: -14,
  },
] as const;

function HeroCardMockup({ id, pill }: { id: string; pill: string }) {
  if (id === "sc360") {
    return (
      <div className="my-auto flex flex-col gap-2">
        <div className="flex items-end gap-1.5 h-16 px-1">
          {[42, 68, 52, 86, 74, 96].map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-sm"
              style={{
                height: `${h}%`,
                backgroundColor: i === 5 ? pill : "rgba(237,234,227,0.22)",
              }}
            />
          ))}
        </div>
        <div className="flex justify-between font-mono-label text-[9px] opacity-65">
          <span>7 DEPTS</span>
          <span>46 TESTS</span>
        </div>
      </div>
    );
  }
  if (id === "craftlens") {
    return (
      <div className="my-auto flex flex-col items-center gap-2.5">
        <svg viewBox="0 0 80 60" className="h-14 w-20" aria-hidden>
          <circle cx="40" cy="30" r="22" fill="none" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.5" />
          <circle cx="40" cy="30" r="13" fill="none" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.5" />
          <circle cx="40" cy="30" r="4" fill="currentColor" />
          <line x1="40" y1="30" x2="57" y2="16" stroke="currentColor" strokeWidth="2" />
        </svg>
        <div className="w-full space-y-1">
          <div className="h-1.5 w-full rounded-full bg-black/15">
            <div className="h-full w-4/5 rounded-full bg-black" />
          </div>
          <div className="h-1.5 w-full rounded-full bg-black/15">
            <div className="h-full w-3/5 rounded-full bg-black/60" />
          </div>
        </div>
      </div>
    );
  }
  if (id === "dj-finvault") {
    return (
      <div className="my-auto flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className="rounded bg-[#121212] px-1.5 py-0.5 font-mono-label text-[8px] font-bold text-white">
            IPO LIVE
          </span>
          <span className="font-mono-label text-[9.5px] font-bold text-[#2541E8]">9 REG</span>
        </div>
        <svg viewBox="0 0 120 44" className="h-11 w-full" aria-hidden>
          <path
            d="M4 38 C 26 36, 40 20, 62 24 S 92 8, 116 6"
            fill="none"
            stroke="#2541E8"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="116" cy="6" r="3.5" fill="#FF4518" />
        </svg>
        <div className="font-mono-label text-[9px] text-[#5D5C57]">67 CALCULATORS</div>
      </div>
    );
  }
  return (
    <div className="my-auto flex flex-col items-center gap-2">
      <div className="flex h-16 w-11 flex-col justify-between rounded-lg border-2 border-[#121212] bg-[#121212]/10 p-1.5">
        <div className="mx-auto h-1 w-4 rounded-full bg-[#121212]/60" />
        <div className="h-0.5 w-full bg-[#121212]" />
        <div className="space-y-1">
          <div className="h-1 w-full rounded bg-[#121212]/35" />
          <div className="h-1 w-2/3 rounded bg-[#121212]/35" />
        </div>
      </div>
      <div className="font-mono-label text-[9px] font-semibold">FIELD SCANNER</div>
    </div>
  );
}

type HeroCardSpec = (typeof HERO_CARDS)[number];

function HeroCardItem({
  card,
  idx,
  sx,
  sy,
  prefersReduced,
  onFocusCard,
  onOpenCard,
}: {
  card: HeroCardSpec;
  idx: number;
  sx: MotionValue<number>;
  sy: MotionValue<number>;
  prefersReduced: boolean | null;
  onFocusCard: (i: number) => void;
  onOpenCard: (id: string) => void;
}) {
  const tx = useTransform(sx, (v) => (prefersReduced ? 0 : v * card.depth));
  const ty = useTransform(sy, (v) => (prefersReduced ? 0 : v * card.depth));

  return (
    <motion.button
      type="button"
      data-cursor="view"
      onMouseEnter={() => onFocusCard(idx)}
      onFocus={() => onFocusCard(idx)}
      onClick={() => onOpenCard(card.id)}
      style={{
        backgroundColor: card.bg,
        color: card.fg,
        x: tx,
        y: ty,
      }}
      initial={prefersReduced ? false : { rotate: card.baseRot, scale: 0.94 }}
      animate={{ rotate: card.baseRot, scale: 1 }}
      whileHover={prefersReduced ? undefined : { y: -14, rotate: 0, scale: 1.07 }}
      whileTap={prefersReduced ? undefined : { scale: 0.97 }}
      transition={{ type: "spring", stiffness: 320, damping: 22 }}
      className="hero-card-el group relative z-10 -mx-1.5 flex h-[192px] w-[124px] shrink-0 flex-col justify-between rounded-[8px] border-[4px] border-white p-3 text-left shadow-[0_20px_42px_rgba(18,18,18,0.18)] hover:z-30 lg:-mx-2 lg:h-[228px] lg:w-[148px]"
    >
      <div className="flex items-center justify-between gap-1">
        <span className="font-mono-label text-[9px] uppercase opacity-75">
          {card.index}
        </span>
        <span
          className="h-2 w-2 rounded-full"
          style={{ backgroundColor: card.pill }}
          aria-hidden
        />
      </div>

      <HeroCardMockup id={card.id} pill={card.pill} />

      <div className="border-t border-current/15 pt-2">
        <span className="block font-display text-[14px] font-bold leading-tight lg:text-[15.5px]">
          {card.title}
        </span>
      </div>
    </motion.button>
  );
}

export default function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [hoveredLetter, setHoveredLetter] = useState<number | null>(null);
  const prefersReduced = useReducedMotion();
  const { tokens } = useProFinish();

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 160, damping: 24 });
  const sy = useSpring(my, { stiffness: 160, damping: 24 });

  useEffect(() => {
    if (prefersReduced || !rootRef.current) return;

    let cancelled = false;
    let revert: (() => void) | null = null;

    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ default: gsap }, { ScrollTrigger }]) => {
      if (cancelled || !rootRef.current) return;
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        gsap.to(".hero-letter-el", {
          y: (i) => (i % 2 === 0 ? -36 : -18),
          x: (i) => (i - 2) * 16,
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        gsap.to(".hero-card-el", {
          y: (i) => (i % 2 === 0 ? -52 : -76),
          rotate: (i) => (i % 2 === 0 ? -7 : 7),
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

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mx.set(nx);
    my.set(ny);
  };

  const handlePointerLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const openModal = (id: string) => {
    window.dispatchEvent(new CustomEvent("open-project", { detail: id }));
  };

  const activeCard = HERO_CARDS[activeIdx];
  const extrusionShadow = `3px 1.5px 0 ${tokens.swatch}, 6px 3px 0 ${tokens.swatch}, 9px 4.5px 0 ${tokens.swatch}, 12px 6px 0 ${tokens.swatch}`;

  return (
    <header
      ref={rootRef}
      id="top"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative overflow-hidden bg-[#ECEBE6] pb-14 pt-[96px] text-[#121212] sm:pt-[110px] md:pb-20"
    >
      <div className="mx-auto max-w-[1260px] px-4 sm:px-7">
        {/* Centered Monospace Eyebrow */}
        <p className="text-center font-mono-label text-[11.5px] uppercase tracking-[0.14em] text-[#5D5C57] sm:text-[13px]">
          {profile.name} · AI ENGINEER AT STYLECRAFTUS · FLORIDA, US
        </p>

        {/* Accessible screen-reader primary heading */}
        <h1 className="sr-only">
          {profile.name} — {profile.role}
        </h1>

        {/* Desktop & Tablet Monumental J A S H U + Interleaved Device Mockup Cards */}
        <div className="relative mx-auto mt-10 hidden items-center justify-center md:flex md:h-[236px] lg:h-[276px]">
          <div className="flex items-center justify-center gap-0.5 lg:gap-1.5">
            {LETTERS.map((letter, idx) => {
              const card = HERO_CARDS[idx];
              const isLetterHovered = hoveredLetter === idx;
              return (
                <div key={letter} className="flex items-center">
                  <motion.span
                    aria-hidden
                    onMouseEnter={() => setHoveredLetter(idx)}
                    onMouseLeave={() => setHoveredLetter(null)}
                    animate={{
                      y: isLetterHovered ? -12 : 0,
                      scale: isLetterHovered ? 1.04 : 1,
                    }}
                    transition={{ type: "spring", stiffness: 360, damping: 20 }}
                    className="hero-letter-el cursor-default select-none font-display text-[clamp(112px,14.8vw,216px)] font-extrabold leading-[0.8] tracking-[-0.04em]"
                    style={{ color: "#121212", textShadow: extrusionShadow }}
                  >
                    {letter}
                  </motion.span>

                  {card && (
                    <HeroCardItem
                      card={card}
                      idx={idx}
                      sx={sx}
                      sy={sy}
                      prefersReduced={prefersReduced}
                      onFocusCard={setActiveIdx}
                      onOpenCard={openModal}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile Monumental Wordmark + Clean 2x2 Cards */}
        <div className="mt-7 md:hidden">
          <div className="flex justify-center">
            <span
              aria-hidden
              className="select-none font-display text-[76px] font-extrabold leading-[0.85] tracking-[-0.04em]"
              style={{ color: "#121212", textShadow: extrusionShadow }}
            >
              JASHU
            </span>
          </div>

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
        <p className="mx-auto mt-10 max-w-[660px] text-center font-display text-[clamp(22px,2.9vw,34px)] font-semibold leading-[1.18] tracking-[-0.025em] text-[#121212] md:min-h-[82px]">
          I build AI platforms, ML models and dashboards for teams that ship every week.
        </p>

        {/* Bottom 3-Zone Caption + Primary CTA Bar */}
        <div className="mt-10 grid grid-cols-1 items-center gap-6 border-t border-[#121212]/15 pt-6 md:grid-cols-[1fr_auto_1fr]">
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

          <div className="flex flex-wrap items-center justify-start gap-5 md:justify-center">
            <motion.a
              href="#work"
              whileHover={prefersReduced ? undefined : { y: -2 }}
              whileTap={prefersReduced ? undefined : { scale: 0.98 }}
              className="group inline-flex items-center gap-3 rounded-full bg-[#121212] py-2 pl-5 pr-2 text-[14px] font-semibold text-[#ECEBE6]"
            >
              <Roll text="See selected work" />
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
              className="group text-[14px] font-semibold text-[#121212] underline underline-offset-4 hover:opacity-75"
            >
              <Roll text="Download CV" />
            </a>
          </div>

          <div className="hidden text-right font-mono-label text-[12px] text-[#5D5C57] md:block">
            M.S. FAU (3.88 GPA) · 10 LIVE SYSTEMS
          </div>
        </div>
      </div>
    </header>
  );
}
