"use client";
import { useState } from "react";
import { Theme } from "@astryxdesign/core/theme";
import { Badge } from "@astryxdesign/core/Badge";
import { Card } from "@astryxdesign/core/Card";
import { ProgressBar } from "@astryxdesign/core/ProgressBar";
import { themes, defaultThemeSlug } from "@/astryx-themes";
import { automations, craftlensPhases } from "@/data/portfolio";

export default function SystemsSpotlight() {
  const [phase, setPhase] = useState(0);
  const current = craftlensPhases[phase];

  return (
    <Theme theme={themes[defaultThemeSlug]} mode="dark">
      <section
        id="systems"
        className="systems-bg mt-16 border-y border-white/10 py-20 text-[#f8fafc] md:py-24"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-7">
          <div>
            <p className="text-[13px] font-semibold text-[#60a5fa]">Architecture deep-dive</p>
            <h2 className="mt-2 font-display text-[clamp(30px,4vw,48px)] font-bold leading-[1.06] tracking-[-0.025em] text-[#f8fafc]">
              How CraftLens &amp; Automations Run
            </h2>
            <p className="mt-2.5 max-w-[600px] text-[#cbd5e1]">
              A grounded three-phase intelligence engine paired with scheduled pipelines that eliminate repetitive Friday spreadsheet work.
            </p>
          </div>

          {/* Interactive CraftLens 3-phase showcase */}
          <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-[340px_1fr]">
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
                    onClick={() => setPhase(idx)}
                    className={`flex items-baseline gap-3 rounded-2xl border px-4 py-4 text-left transition-colors duration-150 ${
                      active
                        ? "border-[#3b82f6] bg-[#2563eb]/20 text-[#f8fafc]"
                        : "border-white/10 bg-white/5 text-[#cbd5e1] hover:bg-white/10"
                    }`}
                  >
                    <span className="font-display text-[18px] font-bold text-[#60a5fa]">{ph.step}</span>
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
                <div>
                  <span className="text-[13px] font-semibold text-[#60a5fa]">
                    CraftLens · Phase {current.step} of 0{craftlensPhases.length}
                  </span>
                  <h3 className="mt-2 font-display text-[clamp(24px,3vw,32px)] font-bold leading-tight">
                    {current.title}
                  </h3>
                  <p className="mt-3 max-w-[62ch] text-[15.5px] text-[var(--color-text-secondary)]">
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
            </Card>
          </div>

          {/* Automations grid */}
          <div className="mt-16 flex flex-wrap items-baseline justify-between gap-4">
            <h3 className="font-display text-[clamp(24px,3vw,32px)] font-bold text-[#f8fafc]">
              Production Automations
            </h3>
            <span className="text-[13.5px] text-[#94a3b8]">
              Apps Script · n8n · Apify · Workspace APIs
            </span>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {automations.map((item) => (
              <div key={item.name} className="h-full">
                <Card padding={5} elevation="low" height="100%">
                  <div className="flex h-full flex-col justify-between gap-4">
                    <div>
                      <div className="mb-3 flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-[#3b82f6]" aria-hidden />
                        <span className="h-px flex-1 bg-white/15" aria-hidden />
                        <span className="h-1.5 w-1.5 rounded-full bg-[#f59e0b]" aria-hidden />
                      </div>
                      <h4 className="text-[17px] font-semibold">{item.name}</h4>
                      <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--color-text-secondary)]">
                        {item.detail}
                      </p>
                    </div>
                    <div className="flex items-center justify-between gap-2 border-t border-[var(--color-border)] pt-3 text-[12.5px]">
                      <span className="text-[var(--color-text-secondary)]">{item.stack}</span>
                      <Badge variant="warning" label={item.tag} />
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
