"use client";
import { useEffect, useRef, useState } from "react";
import { Theme } from "@astryxdesign/core/theme";
import { Badge } from "@astryxdesign/core/Badge";
import { Card } from "@astryxdesign/core/Card";
import { ProgressBar } from "@astryxdesign/core/ProgressBar";
import { themes, defaultThemeSlug } from "@/astryx-themes";
import { automations, craftlensPhases } from "@/data/portfolio";
import { useProFinish } from "@/lib/finishContext";

const APERTURE_LABELS = ["f/1.48 · Wide Discovery", "f/2.0 · Telemetry Lock", "f/4.0 · Precision Brief"];

export default function SystemsSpotlight() {
  const stageRef = useRef<HTMLDivElement>(null);
  const autoGridRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState(0);
  const [manualLock, setManualLock] = useState(false);
  const { tokens } = useProFinish();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !stageRef.current) return;

    let cancelled = false;
    let revert: (() => void) | null = null;

    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ default: gsap }, { ScrollTrigger }]) => {
      if (cancelled || !stageRef.current) return;
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        ScrollTrigger.create({
          trigger: stageRef.current,
          start: "top 65%",
          end: "bottom 35%",
          onUpdate: (self) => {
            if (manualLock) return;
            const idx = Math.min(
              craftlensPhases.length - 1,
              Math.floor(self.progress * craftlensPhases.length)
            );
            setPhase((prev) => (prev === idx ? prev : idx));
          },
        });

        if (autoGridRef.current) {
          gsap.from(".pro-auto-card", {
            y: 22,
            opacity: 0,
            duration: 0.65,
            ease: "power3.out",
            stagger: 0.06,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: autoGridRef.current,
              start: "top 85%",
              once: true,
            },
          });
        }
      });

      revert = () => ctx.revert();
    });

    return () => {
      cancelled = true;
      revert?.();
    };
  }, [manualLock]);

  const current = craftlensPhases[phase];
  const irisScale = phase === 0 ? 1 : phase === 1 ? 0.78 : 0.56;
  const irisRot = phase * 35;

  return (
    <Theme theme={themes[defaultThemeSlug]} mode="dark">
      <section
        id="systems"
        className="mt-16 border-y border-white/10 bg-[#07070a] py-20 text-[#f5f5f7] md:py-28"
      >
        <div className="mx-auto max-w-[1160px] px-4 sm:px-7">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-[13px] font-semibold tracking-wide" style={{ color: tokens.textAccent }}>
                CraftLens Engine
              </p>
              <h2 className="apple-metallic-text mt-2 font-display text-[clamp(32px,4.8vw,56px)] font-bold leading-[1.03] tracking-[-0.03em]">
                Variable-Aperture Intelligence.
              </h2>
              <p className="mt-3 max-w-[580px] text-[#a1a1a6]">
                A three-phase competitive intelligence engine and quiet scheduled workflows—shifting focus smoothly from broad market discovery to executive deliverables.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-[12.5px] font-semibold text-[#f5f5f7]">
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: tokens.accent }} aria-hidden />
              <span>{APERTURE_LABELS[phase]}</span>
            </div>
          </div>

          {/* Interactive Scroll-Scrubbed 3-Phase Keynote Stage */}
          <div
            ref={stageRef}
            className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-[340px_1fr]"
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
                        ? "bg-white/[0.09] text-[#f5f5f7]"
                        : "border-white/10 bg-white/[0.03] text-[#a1a1a6] hover:bg-white/[0.06]"
                    }`}
                    style={active ? { borderColor: tokens.accent } : undefined}
                  >
                    <span className="font-display text-[18px] font-bold" style={{ color: tokens.textAccent }}>
                      {ph.step}
                    </span>
                    <span className="text-[15px] font-semibold leading-snug">{ph.title}</span>
                  </button>
                );
              })}
            </div>

            <Card padding={6} elevation="med" variant="default">
              <div role="tabpanel" className="grid min-h-[260px] grid-cols-1 items-center gap-6 md:grid-cols-[1fr_140px]">
                <div className="flex h-full flex-col justify-between gap-5">
                  <div>
                    <span className="text-[13px] font-semibold" style={{ color: tokens.textAccent }}>
                      CraftLens · Phase {current.step} of 0{craftlensPhases.length}
                    </span>
                    <h3 className="mt-2 font-display text-[clamp(24px,3vw,32px)] font-bold leading-tight">
                      {current.title}
                    </h3>
                    <p className="mt-3 max-w-[60ch] text-[15.5px] text-[var(--color-text-secondary)]">
                      {current.summary}
                    </p>
                  </div>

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

                {/* Pro Optical Aperture Visualizer */}
                <div className="hidden justify-center md:flex" aria-hidden>
                  <svg width="128" height="128" viewBox="0 0 128 128">
                    <circle cx="64" cy="64" r="56" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
                    <circle cx="64" cy="64" r="44" fill="none" stroke={tokens.accent} strokeOpacity="0.6" strokeWidth="1.5" />
                    <g
                      style={{
                        transform: `rotate(${irisRot}deg) scale(${irisScale})`,
                        transformOrigin: "64px 64px",
                        transition: "transform 420ms cubic-bezier(0.28, 0.11, 0.32, 1)",
                      }}
                    >
                      {[0, 60, 120, 180, 240, 300].map((deg) => (
                        <path
                          key={deg}
                          d="M64 20 L84 42 L64 52 Z"
                          fill={tokens.accent}
                          fillOpacity="0.22"
                          stroke={tokens.accent}
                          strokeOpacity="0.7"
                          strokeWidth="1"
                          transform={`rotate(${deg} 64 64)`}
                        />
                      ))}
                    </g>
                    <circle cx="64" cy="64" r="10" fill={tokens.swatch} stroke="#f5f5f7" strokeOpacity="0.4" />
                  </svg>
                </div>
              </div>
            </Card>
          </div>

          {/* Automations Bento Grid */}
          <div className="mt-16 flex flex-wrap items-baseline justify-between gap-4">
            <h3 className="font-display text-[clamp(24px,3vw,34px)] font-bold text-[#f5f5f7]">
              Background Pipelines. Always On.
            </h3>
            <span className="text-[13.5px] text-[#a1a1a6]">
              Apps Script · n8n · Apify · Workspace APIs
            </span>
          </div>

          <div ref={autoGridRef} className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {automations.map((item) => (
              <div key={item.name} className="pro-auto-card h-full">
                <Card padding={5} elevation="low" height="100%">
                  <div className="flex h-full flex-col justify-between gap-4">
                    <div>
                      <div className="mb-3 flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full" style={{ backgroundColor: tokens.accent }} aria-hidden />
                        <span className="h-px flex-1 bg-white/15" aria-hidden />
                        <span className="h-1.5 w-1.5 rounded-full bg-white/50" aria-hidden />
                      </div>
                      <h4 className="font-display text-[17px] font-bold">{item.name}</h4>
                      <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--color-text-secondary)]">
                        {item.detail}
                      </p>
                    </div>
                    <div className="flex items-center justify-between gap-2 border-t border-[var(--color-border)] pt-3 text-[12.5px]">
                      <span className="text-[var(--color-text-secondary)]">{item.stack}</span>
                      <Badge variant="neutral" label={item.tag} />
                    </div>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Theme>
  );
}
