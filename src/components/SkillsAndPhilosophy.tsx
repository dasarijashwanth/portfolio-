"use client";
import { useMemo, useState } from "react";
import { Badge } from "@astryxdesign/core/Badge";
import { Card } from "@astryxdesign/core/Card";
import { Tab, TabList } from "@astryxdesign/core/TabList";
import { profile, skills } from "@/data/portfolio";
import { useProFinish } from "@/lib/finishContext";

const CATS = [
  { id: "all", label: "All" },
  { id: "ai", label: "AI & ML" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "cloud", label: "Cloud & Ops" },
] as const;

export default function SkillsAndPhilosophy() {
  const [cat, setCat] = useState<(typeof CATS)[number]["id"]>("all");
  const { tokens } = useProFinish();

  const filtered = useMemo(
    () => skills.filter((s) => cat === "all" || s.cat === cat),
    [cat]
  );

  return (
    <section id="skills" className="border-t border-[#121212]/15 bg-[#ECEBE6] py-16 text-[#121212] md:py-24">
      <div className="mx-auto max-w-[1220px] px-4 sm:px-7">
        {/* Concise Philosophy + 3 Focus Tiles */}
        <div id="about" className="grid grid-cols-1 items-start gap-8 border-b border-[#121212]/15 pb-14 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <span className="font-mono-label text-[12px] uppercase tracking-[0.12em]" style={{ color: tokens.accentLightText }}>
              [ PHILOSOPHY ]
            </span>
            <blockquote className="mt-3 font-display text-[clamp(30px,4vw,48px)] font-bold leading-[1.06] tracking-[-0.03em] text-[#121212]">
              {profile.aboutQuote}
            </blockquote>
            <p className="mt-4 max-w-[56ch] text-[15.5px] leading-relaxed text-[#5D5C57]">
              {profile.aboutSummary[0]}
            </p>
          </div>

          <div className="grid gap-3">
            {profile.focusAreas.map((f, idx) => (
              <Card key={f.title} padding={4} elevation="low">
                <div className="flex items-baseline justify-between gap-2">
                  <b className="font-display text-[16px] font-bold text-[#121212]">{f.title}</b>
                  <span className="font-mono-label text-[11px] text-[#5D5C57]">0{idx + 1}</span>
                </div>
                <p className="mt-1 text-[13.5px] text-[#5D5C57]">{f.detail}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Technical Capabilities Ruled Ledger */}
        <div className="pt-14">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="font-mono-label text-[12px] uppercase tracking-[0.12em] text-[#5D5C57]">
                [ CAPABILITIES ]
              </span>
              <h2 className="mt-1 font-poster text-[clamp(36px,5vw,60px)] font-extrabold uppercase leading-none text-[#121212]">
                TECHNICAL STACK
              </h2>
            </div>

            <TabList
              value={cat}
              onChange={(v) => setCat(v as (typeof CATS)[number]["id"])}
              role="tablist"
              hasDivider
            >
              {CATS.map((c) => (
                <Tab key={c.id} value={c.id} label={c.label} />
              ))}
            </TabList>
          </div>

          <div className="mt-6 border-t border-[#121212]/20">
            {filtered.map((s) => (
              <div
                key={s.name}
                className="grid grid-cols-1 items-baseline gap-2 border-b border-[#121212]/12 py-4 md:grid-cols-[72px_270px_1fr_auto] md:gap-6"
              >
                <span className="font-mono-label text-[12px] font-semibold" style={{ color: tokens.accentLightText }}>
                  {s.code}
                </span>
                <b className="font-display text-[17px] font-bold text-[#121212]">{s.name}</b>
                <span className="text-[14px] text-[#5D5C57]">{s.note}</span>
                <Badge variant="neutral" label={`${s.level}%`} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
