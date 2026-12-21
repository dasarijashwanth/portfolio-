"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { Card } from "@astryxdesign/core/Card";
import { ProgressBar } from "@astryxdesign/core/ProgressBar";
import { Tab, TabList } from "@astryxdesign/core/TabList";
import { TextInput } from "@astryxdesign/core/TextInput";
import { profile, skills } from "@/data/portfolio";
import { useProFinish } from "@/lib/finishContext";

const CATS = [
  { id: "all", label: "All" },
  { id: "ai", label: "AI & ML" },
  { id: "frontend", label: "Frontend & PWA" },
  { id: "backend", label: "Backend & DB" },
  { id: "cloud", label: "Automation & Cloud" },
] as const;

export default function SkillsAndPhilosophy() {
  const quoteWrapRef = useRef<HTMLDivElement>(null);
  const [cat, setCat] = useState<(typeof CATS)[number]["id"]>("all");
  const [query, setQuery] = useState("");
  const { tokens } = useProFinish();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !quoteWrapRef.current) return;

    let cancelled = false;
    let revert: (() => void) | null = null;

    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ default: gsap }, { ScrollTrigger }]) => {
      if (cancelled || !quoteWrapRef.current) return;
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        gsap.fromTo(
          ".apple-word",
          { opacity: 0.42 },
          {
            opacity: 1,
            stagger: 0.08,
            ease: "none",
            scrollTrigger: {
              trigger: quoteWrapRef.current,
              start: "top 80%",
              end: "bottom 55%",
              scrub: true,
            },
          }
        );
      }, quoteWrapRef);

      revert = () => ctx.revert();
    });

    return () => {
      cancelled = true;
      revert?.();
    };
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return skills.filter(
      (s) =>
        (cat === "all" || s.cat === cat) &&
        (!q || `${s.name} ${s.note}`.toLowerCase().includes(q))
    );
  }, [cat, query]);

  const quoteWords = useMemo(() => profile.aboutQuote.split(" "), []);

  return (
    <>
      <section id="skills" className="mx-auto max-w-[1160px] px-4 pb-8 pt-20 sm:px-7 md:pt-24">
        <div>
          <p className="text-[13px] font-semibold tracking-wide" style={{ color: tokens.accent }}>
            Tech Specs
          </p>
          <h2 className="apple-metallic-text mt-2 font-display text-[clamp(32px,4.6vw,56px)] font-bold leading-[1.03] tracking-[-0.03em]">
            Inside the Stack.
          </h2>
          <p className="mt-3 max-w-[600px] text-[var(--color-text-secondary)]">
            Every layer engineered to turn raw operational data into fast, tested production software.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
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

          <div className="w-full sm:ml-auto sm:w-[270px]">
            <TextInput
              type="search"
              label="Filter skills"
              isLabelHidden
              startIcon="search"
              placeholder="Filter specs…"
              enterKeyHint="search"
              value={query}
              onChange={(val) => setQuery(val)}
              width="100%"
            />
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((s) => (
            <Card key={s.name} padding={4} elevation="low">
              <div className="flex items-start gap-3">
                <div
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-[12px] border border-white/15 font-display text-[13px] font-bold text-[#f5f5f7]"
                  style={{ backgroundColor: tokens.swatch }}
                >
                  {s.code}
                </div>
                <div className="min-w-0 flex-1">
                  <b className="block truncate text-[15px] font-semibold">{s.name}</b>
                  <span className="mt-1 mb-2.5 block text-[12.5px] leading-snug text-[var(--color-text-secondary)]">
                    {s.note}
                  </span>
                  <ProgressBar
                    label={`${s.name} proficiency`}
                    isLabelHidden
                    hasValueLabel
                    value={s.level}
                    variant="accent"
                  />
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Apple Keynote Scroll-Illuminated Manifesto */}
      <section id="about" className="mx-auto max-w-[1160px] px-4 pb-8 pt-20 sm:px-7 md:pt-24">
        <div ref={quoteWrapRef} className="mb-10">
          <p className="text-[13px] font-semibold tracking-wide" style={{ color: tokens.accent }}>
            Philosophy
          </p>
          <blockquote className="mt-4 max-w-[960px] font-display text-[clamp(28px,4.2vw,52px)] font-bold leading-[1.12] tracking-[-0.028em]">
            {quoteWords.map((word, idx) => (
              <span key={idx} className="apple-word mr-[0.26em] inline-block">
                {word}
              </span>
            ))}
          </blockquote>
          <p className="mt-3 text-[14px] font-semibold text-[var(--color-text-secondary)]">
            — {profile.name}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.08fr_0.92fr]">
          <Card padding={6} elevation="low" height="100%">
            <h3 className="mb-3.5 font-display text-[20px] font-bold">Engineering Approach</h3>
            <div className="space-y-3.5 text-[15.5px] leading-relaxed text-[var(--color-text-secondary)]">
              {profile.aboutSummary.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </Card>

          <Card padding={6} elevation="low" height="100%">
            <h3 className="mb-3.5 font-display text-[20px] font-bold">Core Focus</h3>
            <div className="grid gap-3">
              {profile.focusAreas.map((f) => (
                <Card key={f.title} variant="muted" padding={4}>
                  <b className="block text-[15px] font-semibold">{f.title}</b>
                  <span className="mt-1 block text-[13.5px] leading-relaxed text-[var(--color-text-secondary)]">
                    {f.detail}
                  </span>
                </Card>
              ))}
            </div>
          </Card>
        </div>
      </section>
    </>
  );
}
