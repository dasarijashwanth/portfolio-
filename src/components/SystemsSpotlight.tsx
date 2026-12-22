"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Badge } from "@astryxdesign/core/Badge";
import { Card } from "@astryxdesign/core/Card";
import { ProgressBar } from "@astryxdesign/core/ProgressBar";
import { Theme } from "@astryxdesign/core/theme";
import { themes, defaultThemeSlug } from "@/astryx-themes";
import { automations, craftlensPhases } from "@/data/portfolio";
import { useProFinish } from "@/lib/finishContext";

const PHASE_LABELS = ["01 · Discovery", "02 · Live Pricing", "03 · Deliverables"] as const;

export default function SystemsSpotlight() {
  const stageRef = useRef<HTMLDivElement>(null);
  const autoListRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState(0);
  const [manualLock, setManualLock] = useState(false);
  const prefersReduced = useReducedMotion();
  const { tokens } = useProFinish();

  useEffect(() => {
    if (prefersReduced || !stageRef.current) return;

    let cancelled = false;
    let revert: (() => void) | null = null;

    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ default: gsap }, { ScrollTrigger }]) => {
      if (cancelled || !stageRef.current) return;
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        ScrollTrigger.create({
          trigger: stageRef.current,
          start: "top 68%",
          end: "bottom 35%",
          onUpdate: (self) => {
            if (manualLock) return;
            const next = Math.min(2, Math.floor(self.progress * 2.99));
            setPhase(next);
          },
        });
      });

      ScrollTrigger.refresh();
      revert = () => ctx.revert();
    });

    return () => {
      cancelled = true;
      revert?.();
    };
  }, [manualLock, prefersReduced]);

  const current = craftlensPhases[phase];
  const irisScale = phase === 0 ? 1 : phase === 1 ? 0.78 : 0.56;
  const irisRot = phase * 35;

  return (
    <Theme theme={themes[defaultThemeSlug]} mode="dark">
      <section
        id="systems"
        className="bg-[#121212] py-20 text-[#ECEBE6] md:py-28"
      >
        <div className="mx-auto max-w-[1220px] px-4 sm:px-7">
          <div className="flex flex-col justify-between gap-6 border-b border-white/15 pb-8 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono-label text-[12px] uppercase tracking-[0.14em]" style={{ color: tokens.accentDarkText }}>
                [ CRAFTLENS ENGINE · INTERNAL SYSTEMS ]
              </p>
              <h2 className="mt-2 font-display text-[clamp(36px,5.2vw,64px)] font-bold leading-[0.98] tracking-[-0.03em] text-[#ECEBE6]">
                Three phases. Zero guesswork.
              </h2>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-1.5 font-mono-label text-[12px] text-[#ECEBE6]">
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: tokens.swatch }} aria-hidden />
              <span>{PHASE_LABELS[phase]}</span>
            </div>
          </div>

          {/* 3-Phase Interactive Stage */}
          <div
            ref={stageRef}
            className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-[330px_1fr]"
          >
            <div
              role="tablist"
              aria-label="CraftLens analysis phases"
              className="grid content-start gap-2.5"
            >
              {craftlensPhases.map((ph, idx) => {
                const active = idx === phase;
                return (
                  <button
                    key={ph.step}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setManualLock(true);
                      setPhase(idx);
                    }}
                    className={`flex items-baseline gap-3 rounded-2xl border px-4 py-4 text-left transition-all duration-200 ${
                      active
                        ? "bg-[#1C1C20] text-[#ECEBE6]"
                        : "border-white/12 bg-[#161619] text-[#A19F98] hover:border-white/25"
                    }`}
                    style={active ? { borderColor: tokens.swatch } : undefined}
                  >
                    <span className="font-mono-label text-[14px] font-bold" style={{ color: tokens.accentDarkText }}>
                      {ph.step}
                    </span>
                    <span className="font-display text-[15.5px] font-semibold leading-snug">{ph.title}</span>
                  </button>
                );
              })}
            </div>

            <Card padding={6} elevation="low">
              <div role="tabpanel" className="grid min-h-[250px] grid-cols-1 items-center gap-6 md:grid-cols-[1fr_132px]">
                <div className="flex h-full flex-col justify-between gap-5 overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={current.step}
                      initial={prefersReduced ? false : { y: 12, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={prefersReduced ? undefined : { y: -12, opacity: 0 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <span className="font-mono-label text-[12px] uppercase tracking-wider" style={{ color: tokens.accentDarkText }}>
                        Phase {current.step} of 0{craftlensPhases.length}
                      </span>
                      <h3 className="mt-2 font-display text-[clamp(24px,3vw,32px)] font-bold leading-tight text-[#EDEAE3]">
                        {current.title}
                      </h3>
                      <p className="mt-3 max-w-[60ch] text-[15px] leading-relaxed text-[#A19F98]">
                        {current.summary}
                      </p>
                    </motion.div>
                  </AnimatePresence>

                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      {current.tags.map((tag) => (
                        <Badge key={tag} variant="info" label={tag} />
                      ))}
                    </div>
                    <ProgressBar
                      label="CraftLens phase progress"
                      isLabelHidden
                      value={((phase + 1) / craftlensPhases.length) * 100}
                      variant="accent"
                    />
                  </div>
                </div>

                {/* Solid Optical Visualizer (Zero Gradients) */}
                <div className="hidden justify-center md:flex" aria-hidden>
                  <svg width="124" height="124" viewBox="0 0 128 128">
                    <circle cx="64" cy="64" r="56" fill="none" stroke="rgba(236,235,230,0.16)" strokeWidth="1.5" />
                    <circle cx="64" cy="64" r="42" fill="none" stroke={tokens.swatch} strokeWidth="2" />
                    <g
                      style={{
                        transform: `rotate(${irisRot}deg) scale(${irisScale})`,
                        transformOrigin: "64px 64px",
                        transition: "transform 420ms cubic-bezier(0.16, 1, 0.3, 1)",
                      }}
                    >
                      {[0, 60, 120, 180, 240, 300].map((deg) => (
                        <path
                          key={deg}
                          d="M64 20 L84 42 L64 52 Z"
                          fill="none"
                          stroke={tokens.swatch}
                          strokeWidth="1.4"
                          transform={`rotate(${deg} 64 64)`}
                        />
                      ))}
                    </g>
                    <circle cx="64" cy="64" r="9" fill={tokens.swatch} />
                  </svg>
                </div>
              </div>
            </Card>
          </div>

          {/* Editorial Ruled Automations Ledger */}
          <div className="mt-20">
            <div className="flex flex-wrap items-baseline justify-between gap-4 pb-5">
              <h3 className="font-poster text-[clamp(36px,5vw,60px)] font-extrabold uppercase leading-none text-[#ECEBE6]">
                AUTOMATION PIPELINES
              </h3>
              <span className="font-mono-label text-[12px] uppercase tracking-wider text-[#A19F98]">
                [ APPS SCRIPT · N8N · APIFY ]
              </span>
            </div>

            <div ref={autoListRef} className="border-t border-white/15">
              {automations.map((item, idx) => (
                <motion.div
                  key={item.name}
                  initial={prefersReduced ? false : { y: 16, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.4,
                    delay: prefersReduced ? 0 : idx * 0.04,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="auto-row grid grid-cols-1 items-baseline gap-3 border-b border-white/12 py-5 transition-colors hover:bg-white/[0.025] md:grid-cols-[72px_280px_1fr_auto]"
                >
                  <span className="font-mono-label text-[12px] text-[#A19F98]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h4 className="font-display text-[19px] font-bold text-[#ECEBE6]">{item.name}</h4>
                  <p className="text-[14.5px] leading-relaxed text-[#A19F98]">{item.detail}</p>
                  <div className="flex items-center gap-2 md:justify-end">
                    <span className="font-mono-label text-[11.5px] text-[#A19F98]">{item.stack}</span>
                    <Badge variant="neutral" label={item.tag} />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Theme>
  );
}
