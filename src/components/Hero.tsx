"use client";
import { useEffect, useRef, useState } from "react";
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
    tilt: "-rotate-3",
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
    tilt: "rotate-2",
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
    tilt: "-rotate-2",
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
    tilt: "rotate-3",
    metric: "Kotlin → Web PWA",
  },
] as const;

export default function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const { tokens } = useProFinish();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !rootRef.current || !stageRef.current) return;

    let cancelled = false;
    let revert: (() => void) | null = null;

    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ default: gsap }, { ScrollTrigger }]) => {
      if (cancelled || !rootRef.current) return;
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        gsap.to(stageRef.current, {
          y: -28,
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }, rootRef);

      revert = () => ctx.revert();
    });

    return () => {
      cancelled = true;
      revert?.();
    };
  }, []);

  const openModal = (id: string) => {
    window.dispatchEvent(new CustomEvent("open-project", { detail: id }));
  };

  const activeCard = HERO_CARDS[activeIdx];
  const extrusionShadow = `3px 1.5px 0 ${tokens.swatch}, 6px 3px 0 ${tokens.swatch}, 9px 4.5px 0 ${tokens.swatch}, 12px 6px 0 ${tokens.swatch}`;

  return (
    <header
      ref={rootRef}
      id="top"
      className="relative bg-[#ECEBE6] pb-16 pt-[96px] text-[#121212] sm:pt-[108px] md:pb-24"
    >
      <div className="mx-auto max-w-[1220px] px-4 sm:px-7">
        {/* Centered Monospace Eyebrow */}
        <p className="text-center font-mono-label text-[11.5px] uppercase tracking-[0.14em] text-[#5D5C57] sm:text-[13px]">
          {profile.name} · AI ENGINEER AT STYLECRAFTUS · FLORIDA, US
        </p>

        {/* Accessible screen-reader primary heading */}
        <h1 className="sr-only">
          {profile.name} — {profile.role}
        </h1>

        {/* Desktop & Tablet Monumental J A S H U + Interleaved Cards */}
        <div
          ref={stageRef}
          className="relative mx-auto mt-10 hidden items-center justify-center md:flex md:py-4"
        >
          <div className="flex items-center justify-center">
            {LETTERS.map((letter, idx) => {
              const card = HERO_CARDS[idx];
              return (
                <div key={letter} className="flex items-center">
                  <span
                    aria-hidden
                    className="select-none font-display text-[clamp(96px,12.5vw,176px)] font-extrabold leading-[0.82] tracking-[-0.04em]"
                    style={{ color: "#121212", textShadow: extrusionShadow }}
                  >
                    {letter}
                  </span>

                  {card && (
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIdx(idx)}
                      onFocus={() => setActiveIdx(idx)}
                      onClick={() => openModal(card.id)}
                      className={`group relative z-10 -mx-2.5 flex h-[196px] w-[132px] shrink-0 flex-col justify-between rounded-[6px] border-4 border-white p-3 text-left shadow-[0_18px_36px_rgba(18,18,18,0.18)] transition-all duration-300 hover:z-20 hover:-translate-y-2 hover:rotate-0 lg:-mx-3 lg:h-[234px] lg:w-[156px] ${card.tilt}`}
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
                        <span className="text-[12px] font-bold transition-transform group-hover:translate-x-0.5">
                          ↗
                        </span>
                      </div>
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile Monumental Wordmark + Clean 2x2 Project Cards */}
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
              <button
                key={card.id}
                type="button"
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
              </button>
            ))}
          </div>
        </div>

        {/* Crisp Statement Below Hero Wordmark */}
        <p className="mx-auto mt-10 max-w-[660px] text-center font-display text-[clamp(22px,2.9vw,34px)] font-semibold leading-[1.18] tracking-[-0.025em] text-[#121212]">
          I build AI platforms, ML models and dashboards for teams that ship every week.
        </p>

        {/* Bottom 3-Zone Caption + Primary CTA Bar */}
        <div className="mt-10 grid grid-cols-1 items-center gap-6 border-t border-[#121212]/15 pt-6 md:grid-cols-[1fr_auto_1fr]">
          <div>
            <b className="block font-display text-[18px] font-bold text-[#121212]">
              {activeCard.title}
            </b>
            <span className="font-mono-label text-[12px] text-[#5D5C57]">
              {activeCard.index} · {activeCard.sub}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-start gap-4 md:justify-center">
            <a
              href="#work"
              className="inline-flex items-center gap-3 rounded-full bg-[#121212] py-2 pl-5 pr-2 text-[14px] font-semibold text-[#ECEBE6] transition-transform hover:-translate-y-0.5"
            >
              <span>See selected work</span>
              <span
                className="grid h-8 w-8 place-items-center rounded-full text-[15px] text-white"
                style={{ backgroundColor: tokens.swatch }}
                aria-hidden
              >
                →
              </span>
            </a>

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
    </header>
  );
}
