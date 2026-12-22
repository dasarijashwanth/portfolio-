"use client";
import { useMemo, useState } from "react";
import { Card } from "@astryxdesign/core/Card";
import { ProgressBar } from "@astryxdesign/core/ProgressBar";
import { Tab, TabList } from "@astryxdesign/core/TabList";
import { TextInput } from "@astryxdesign/core/TextInput";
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
  const [query, setQuery] = useState("");
  const { tokens } = useProFinish();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return skills.filter(
      (s) =>
        (cat === "all" || s.cat === cat) &&
        (!q || `${s.name} ${s.note}`.toLowerCase().includes(q))
    );
  }, [cat, query]);

  return (
    <>
      {/* Concise Philosophy & Bio */}
      <section id="about" className="border-t border-[#121212]/15 bg-[#ECEBE6] py-16 text-[#121212] md:py-20">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-7">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1.15fr_0.85fr]">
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
                    <span className="font-mono-label text-[11px] text-[#5D5C57]">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="mt-1 text-[13.5px] text-[#5D5C57]">{f.detail}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Technical Stack Filter Grid */}
      <section id="skills" className="border-t border-[#121212]/15 bg-[#ECEBE6] py-16 text-[#121212] md:py-20">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-7">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="font-mono-label text-[12px] uppercase tracking-[0.12em] text-[#5D5C57]">
                [ TECHNICAL STACK ]
              </span>
              <h2 className="mt-1 font-poster text-[clamp(36px,5vw,60px)] font-extrabold uppercase leading-none text-[#121212]">
                TOOLS &amp; CAPABILITIES
              </h2>
            </div>

            <div className="w-full sm:w-[260px]">
              <TextInput
                type="search"
                label="Filter skills"
                isLabelHidden
                startIcon="search"
                placeholder="Search Python, SQL, Next.js…"
                enterKeyHint="search"
                value={query}
                onChange={(val) => setQuery(val)}
                width="100%"
              />
            </div>
          </div>

          <div className="mt-6">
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

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((s) => (
              <Card key={s.name} padding={5} elevation="low" height="100%">
                <div className="flex h-full flex-col gap-3">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className="grid h-9 w-9 shrink-0 place-items-center rounded-lg font-mono-label text-[12px] font-bold text-white"
                        style={{ backgroundColor: "#121212" }}
                      >
                        {s.code}
                      </span>
                      <span className="font-display text-[15.5px] font-bold text-[#121212]">{s.name}</span>
                    </div>
                    <span className="font-mono-label text-[12px] font-semibold" style={{ color: tokens.accentLightText }}>
                      {s.level}%
                    </span>
                  </div>

                  <p className="text-[13.5px] leading-relaxed text-[#5D5C57]">{s.note}</p>

                  <div className="mt-auto pt-1">
                    <ProgressBar label={`${s.name} proficiency`} isLabelHidden value={s.level} variant="accent" />
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
