"use client";
import { useEffect, useRef, useState } from "react";
import { Theme } from "@astryxdesign/core/theme";
import { Badge } from "@astryxdesign/core/Badge";
import { Card } from "@astryxdesign/core/Card";
import { ProgressBar } from "@astryxdesign/core/ProgressBar";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { themes, defaultThemeSlug } from "@/astryx-themes";
import { automations, craftlensPhases } from "@/data/portfolio";
import AnimePrecisionGrid from "@/components/AnimePrecisionGrid";

gsap.registerPlugin(ScrollTrigger);

export default function SystemsSpotlight() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState(0);
  const [manualLock, setManualLock] = useState(false);
  const [mounted, setMounted] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (reduced || !stageRef.current) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const trigger = ScrollTrigger.create({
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
      return () => trigger.kill();
    });

    return () => mm.revert();
  }, [reduced, manualLock]);

  const current = craftlensPhases[phase];
  const animatePipe = mounted && !reduced;

  return (
    <Theme theme={themes[defaultThemeSlug]} mode="dark">
      <section
        id="systems"
        data-shape-index="2"
        className="systems-bg mt-16 border-y border-white/10 py-20 text-[#f6f3ec] md:py-24"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-7">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-[13px] font-semibold text-[#f2c14e]">Architecture deep-dive</p>
            <h2
              data-skew
              className="mt-2 font-display text-[clamp(32px,4.2vw,52px)] font-semibold leading-[1.02] tracking-[-0.022em] text-[#f6f3ec]"
            >
              How CraftLens &amp; Automations Run
            </h2>
            <p className="mt-2.5 max-w-[600px] text-[#f6f3ec]/80">
              A grounded three-phase intelligence engine paired with quiet scheduled pipelines that eliminate repetitive Friday spreadsheet work.
            </p>
          </motion.div>

          {/* Interactive CraftLens 3-phase showcase */}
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
                    data-cursor="explore"
                    aria-selected={active}
                    onClick={() => {
                      setManualLock(true);
                      setPhase(idx);
                    }}
                    className={`flex items-baseline gap-3 rounded-2xl border px-4 py-4 text-left transition-all ${
                      active
                        ? "border-[#f2c14e] bg-[#f2c14e]/15 text-[#f6f3ec]"
                        : "border-white/12 bg-white/5 text-[#f6f3ec]/85 hover:translate-x-1 hover:bg-white/10"
                    }`}
                  >
                    <span className="font-display text-[18px] text-[#f2c14e]">{ph.step}</span>
                    <span className="text-[15px] font-semibold leading-snug">{ph.title}</span>
                  </button>
                );
              })}
            </div>

            <Card padding={6} elevation="med" variant="default">
              <div
                role="tabpanel"
                className="flex min-h-[240px] flex-col justify-between gap-5"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.step}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <span className="text-[13px] font-semibold text-[#f2c14e]">
                      CraftLens · Phase {current.step} of 0{craftlensPhases.length}
                    </span>
                    <h3 className="mt-2 font-display text-[clamp(24px,3vw,34px)] font-semibold leading-tight">
                      {current.title}
                    </h3>
                    <p className="mt-3 max-w-[62ch] text-[15.5px] text-[var(--color-text-secondary)]">
                      {current.summary}
                    </p>
                  </motion.div>
                </AnimatePresence>

                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {current.tags.map((tag) => (
                      <Badge key={tag} variant="teal" label={tag} />
                    ))}
                  </div>
                  <ProgressBar
                    label="CraftLens phase progress"
                    isLabelHidden
                    value={((phase + 1) / craftlensPhases.length) * 100}
                    variant="accent"
                  />
                  <AnimePrecisionGrid phase={phase} />
                </div>
              </div>
            </Card>
          </div>

          {/* Automations grid */}
          <div className="mt-16 flex flex-wrap items-baseline justify-between gap-4">
            <h3 className="font-display text-[clamp(24px,3vw,32px)] font-semibold text-[#f6f3ec]">
              Production Automations
            </h3>
            <span className="text-[13.5px] text-[#f6f3ec]/80">
              Apps Script · n8n · Apify · Workspace APIs
            </span>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {automations.map((item, idx) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -3 }}
                className="h-full"
              >
                <Card padding={5} elevation="low" height="100%">
                  <div className="flex h-full flex-col justify-between gap-4">
                    <div>
                      <svg viewBox="0 0 260 28" className="h-7 w-full" aria-hidden>
                        <path
                          d="M0 14 C 50 2, 85 26, 130 14 S 210 2, 260 14"
                          fill="none"
                          stroke="rgba(255,255,255,0.16)"
                          strokeWidth="1.8"
                        />
                        <path
                          d="M0 14 C 50 2, 85 26, 130 14 S 210 2, 260 14"
                          fill="none"
                          stroke="#f2c14e"
                          strokeWidth="2.2"
                          strokeDasharray="6 14"
                          strokeLinecap="round"
                        >
                          {animatePipe && (
                            <animate
                              attributeName="stroke-dashoffset"
                              from="0"
                              to="-40"
                              dur="1.3s"
                              repeatCount="indefinite"
                            />
                          )}
                        </path>
                      </svg>
                      <h4 className="mt-2 text-[17.5px] font-semibold">{item.name}</h4>
                      <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--color-text-secondary)]">
                        {item.detail}
                      </p>
                    </div>
                    <div className="flex items-center justify-between gap-2 border-t border-[var(--color-border)] pt-3 text-[12.5px]">
                      <span className="text-[var(--color-text-secondary)]">{item.stack}</span>
                      <Badge variant="yellow" label={item.tag} />
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Theme>
  );
}
