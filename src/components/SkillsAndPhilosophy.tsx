"use client";
import { useMemo, useState } from "react";
import { Blockquote } from "@astryxdesign/core/Blockquote";
import { Card } from "@astryxdesign/core/Card";
import { ProgressBar } from "@astryxdesign/core/ProgressBar";
import { Tab, TabList } from "@astryxdesign/core/TabList";
import { TextInput } from "@astryxdesign/core/TextInput";
import { motion } from "framer-motion";
import { profile, skills } from "@/data/portfolio";

const CATS = [
  { id: "all", label: "All" },
  { id: "ai", label: "AI & ML" },
  { id: "frontend", label: "Frontend & PWA" },
  { id: "backend", label: "Backend & DB" },
  { id: "cloud", label: "Automation & Cloud" },
] as const;

export default function SkillsAndPhilosophy() {
  const [cat, setCat] = useState<(typeof CATS)[number]["id"]>("all");
  const [query, setQuery] = useState("");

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
      <section
        id="skills"
        data-shape-index="4"
        className="mx-auto max-w-[1280px] px-4 pb-8 pt-20 sm:px-7 md:pt-24"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-[13px] font-semibold text-[var(--color-accent)]">Capabilities</p>
          <h2
            data-skew
            className="mt-2 font-display text-[clamp(32px,4.2vw,52px)] font-semibold leading-[1.02] tracking-[-0.022em]"
          >
            Engineering Stack
          </h2>
          <p className="mt-2.5 max-w-[600px] text-[var(--color-text-secondary)]">
            Tools I use daily to move from raw data or messy spreadsheets to fast, tested production software.
          </p>
        </motion.div>

        <div className="mt-7 flex flex-wrap items-center gap-3">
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

          <div className="w-full sm:ml-auto sm:w-[280px]">
            <TextInput
              type="search"
              label="Filter skills"
              isLabelHidden
              startIcon="search"
              placeholder="Filter skills…"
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
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-[13px] bg-[var(--color-accent-muted)] font-display text-[14px] font-semibold text-[var(--color-accent)]">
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

      {/* Philosophy & How I Build */}
      <section id="about" className="mx-auto max-w-[1280px] px-4 pb-8 pt-20 sm:px-7 md:pt-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-[13px] font-semibold text-[var(--color-accent)]">Philosophy</p>
          <h2
            data-skew
            className="mt-2 font-display text-[clamp(32px,4.2vw,52px)] font-semibold leading-[1.02] tracking-[-0.022em]"
          >
            How I Build
          </h2>
        </motion.div>

        <div className="mt-7 grid grid-cols-1 gap-5 lg:grid-cols-[1.08fr_0.92fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <Card padding={6} elevation="low" height="100%">
              <div className="mb-5">
                <Blockquote cite={profile.name}>
                  <span className="font-display text-[clamp(20px,2.2vw,26px)] font-medium leading-snug">
                    {profile.aboutQuote}
                  </span>
                </Blockquote>
              </div>
              <div className="space-y-3.5 text-[15.5px] leading-relaxed text-[var(--color-text-secondary)]">
                {profile.aboutSummary.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <Card padding={6} elevation="low" height="100%">
              <h3 className="mb-3.5 text-[19px] font-semibold">Core Focus</h3>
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
          </motion.div>
        </div>
      </section>
    </>
  );
}
