"use client";
import { Badge } from "@astryxdesign/core/Badge";
import { Button } from "@astryxdesign/core/Button";
import { ClickableCard } from "@astryxdesign/core/ClickableCard";
import { Theme } from "@astryxdesign/core/theme";
import { themes, defaultThemeSlug } from "@/astryx-themes";
import { profile, projects, stats } from "@/data/portfolio";

const PALETTE = ["#0f172a", "#1e3a8a", "#0369a1", "#334155"];
const colorFor = (s: string) =>
  PALETTE[[...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7) % PALETTE.length];
const initials = (n: string) =>
  n
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0] || "")
    .join("")
    .toUpperCase();

const PILLARS = [
  { label: "AI & Agents", detail: "Claude API · MCP Servers · Grounded Engines" },
  { label: "Executive UI", detail: "Next.js 15 · React 19 · TypeScript" },
  { label: "Data Systems", detail: "Supabase · PostgreSQL · Upstash Redis" },
  { label: "Automation", detail: "Apps Script · n8n · Apify Pipelines" },
];

export default function Hero() {
  const featured = projects.slice(0, 3);

  const openProjectModal = (id: string) => {
    window.dispatchEvent(new CustomEvent("open-project", { detail: id }));
  };

  return (
    <header
      id="top"
      className="hero-bg relative isolate overflow-hidden pt-[calc(var(--nav-h)+48px)] text-[#f8fafc]"
    >
      <div
        aria-hidden
        className="hero-grid-lines pointer-events-none absolute inset-0 -z-10 opacity-45"
      />

      <div className="mx-auto max-w-[1280px] px-4 sm:px-7">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <div className="inline-flex">
              <Badge variant="blue" label={profile.badge} />
            </div>

            <h1 className="my-5 font-display text-[clamp(40px,5.6vw,76px)] font-bold leading-[1.01] tracking-[-0.03em] text-[#f8fafc]">
              {profile.heroLines.map((line, i) => (
                <span key={line} className="block">
                  <span
                    className={
                      i === profile.heroLines.length - 1 ? "text-[#60a5fa]" : undefined
                    }
                  >
                    {line}
                  </span>
                </span>
              ))}
            </h1>

            <p className="mb-8 max-w-[540px] font-sans text-[16.5px] leading-relaxed text-[#cbd5e1] sm:text-[18px]">
              {profile.heroLede}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Button
                href="#work"
                variant="primary"
                size="lg"
                label="Explore Selected Work"
              />
              <Button
                href="#contact"
                variant="secondary"
                size="lg"
                label="Get in Touch"
              />
            </div>
          </div>

          {/* Calm structured featured systems index */}
          <Theme theme={themes[defaultThemeSlug]} mode="dark">
            <div
              className="rounded-2xl border border-white/10 bg-[#111a2e]/90 p-5 shadow-2xl"
              aria-label="Featured systems index"
            >
              <div className="mb-3.5 flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-[13px] font-semibold text-[#94a3b8]">
                  Featured Production Systems
                </span>
                <span className="text-[12px] font-medium text-[#60a5fa]">
                  Click to inspect
                </span>
              </div>

              <div className="grid gap-3">
                {featured.map((project) => (
                  <ClickableCard
                    key={project.id}
                    label={`Open ${project.name} case study`}
                    onClick={() => openProjectModal(project.id)}
                    elevation="low"
                    padding={4}
                    width="100%"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <span
                          className="grid h-9 w-9 shrink-0 place-items-center rounded-[10px] border border-white/15 font-display text-[12px] font-bold text-[#f8fafc]"
                          style={{ backgroundColor: colorFor(project.name) }}
                        >
                          {initials(project.name)}
                        </span>
                        <div>
                          <div className="text-[15px] font-semibold leading-tight text-[var(--color-text-primary)]">
                            {project.name}
                          </div>
                          <p className="mt-1 text-[13px] leading-snug text-[var(--color-text-secondary)]">
                            {project.tagline}
                          </p>
                        </div>
                      </div>
                      <Badge
                        variant={project.status === "Active" ? "warning" : "info"}
                        label={project.year}
                      />
                    </div>
                  </ClickableCard>
                ))}
              </div>
            </div>
          </Theme>
        </div>

        {/* Clean static metrics row */}
        <div className="mt-12 grid grid-cols-2 gap-[1px] overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-[#0e1628]/90 px-5 py-4">
              <b className="block font-display text-[30px] font-bold leading-none tabular-nums text-[#f8fafc] sm:text-[34px]">
                {s.value}
              </b>
              <span className="mt-1.5 block text-[12.5px] text-[#94a3b8]">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Calm static architecture pillars band */}
      <div
        className="mt-12 border-t border-white/10 bg-black/25"
        aria-label="Core engineering disciplines"
      >
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 divide-y divide-white/10 px-4 sm:grid-cols-2 sm:divide-y-0 sm:px-7 lg:grid-cols-4 lg:divide-x">
          {PILLARS.map((pillar) => (
            <div key={pillar.label} className="py-4 sm:pr-5 lg:px-5 lg:first:pl-0 lg:last:pr-0">
              <span className="block text-[12.5px] font-semibold text-[#60a5fa]">
                {pillar.label}
              </span>
              <span className="mt-0.5 block text-[13px] text-[#cbd5e1]">{pillar.detail}</span>
            </div>
          ))}
        </div>
      </div>
    </header>
  );
}
