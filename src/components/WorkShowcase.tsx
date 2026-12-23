"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { Badge } from "@astryxdesign/core/Badge";
import { Button } from "@astryxdesign/core/Button";
import { Card } from "@astryxdesign/core/Card";
import { ClickableCard } from "@astryxdesign/core/ClickableCard";
import { Tab, TabList } from "@astryxdesign/core/TabList";
import { TextInput } from "@astryxdesign/core/TextInput";
import { projects, type ProjectItem } from "@/data/portfolio";
import ProjectArtwork from "@/components/ProjectArtwork";
import { useProFinish } from "@/lib/finishContext";

const ProjectDialog = dynamic(() => import("@/components/ProjectDialog"), {
  ssr: false,
});

const TABS = [
  { id: "all", label: "All" },
  { id: "ai", label: "AI & ML" },
  { id: "fullstack", label: "Full-Stack" },
  { id: "mobile", label: "Mobile & PWA" },
] as const;

const statusVariant = (status: ProjectItem["status"]) => {
  if (status === "Active") return "warning";
  if (status === "Research" || status === "Completed") return "neutral";
  return "info";
};

const initials = (n: string) =>
  n
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0] || "")
    .join("")
    .toUpperCase();

export default function WorkShowcase() {
  const rootRef = useRef<HTMLElement>(null);
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("all");
  const [view, setView] = useState<"cards" | "table">("cards");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const { tokens } = useProFinish();

  useEffect(() => {
    const onOpen = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      const found = projects.find((p) => p.id === id);
      if (found) setSelected(found);
    };
    window.addEventListener("open-project", onOpen);
    return () => window.removeEventListener("open-project", onOpen);
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !rootRef.current) return;

    let cancelled = false;
    let revert: (() => void) | null = null;

    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ default: gsap }, { ScrollTrigger }]) => {
      if (cancelled || !rootRef.current) return;
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        gsap.from(".pro-work-card", {
          y: 26,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.08,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".pro-work-grid",
            start: "top 85%",
            once: true,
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

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: projects.length, ai: 0, fullstack: 0, mobile: 0 };
    projects.forEach((p) => {
      map[p.category] = (map[p.category] || 0) + 1;
    });
    return map;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter(
      (p) =>
        (tab === "all" || p.category === tab) &&
        (!q || `${p.name} ${p.tagline} ${p.summary} ${p.stack.join(" ")}`.toLowerCase().includes(q))
    );
  }, [tab, query]);

  return (
    <section
      ref={rootRef}
      id="work"
      className="mx-auto max-w-[1160px] px-4 pb-12 pt-20 sm:px-7 md:pt-24"
    >
      <div>
        <p className="text-[13px] font-semibold tracking-wide" style={{ color: tokens.accent }}>
          Selected Work
        </p>
        <h2 className="apple-metallic-text mt-2 font-display text-[clamp(32px,4.6vw,56px)] font-bold leading-[1.03] tracking-[-0.03em]">
          Built at Pro Scale.
        </h2>
        <p className="mt-3 max-w-[600px] text-[var(--color-text-secondary)]">
          Internal AI platforms, ML models, computer vision research, field PWAs, and consumer fintech systems.
        </p>
      </div>

      {/* Astryx TabList + View toggle + Search */}
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <TabList
          value={tab}
          onChange={(v) => setTab(v as (typeof TABS)[number]["id"])}
          role="tablist"
          hasDivider
        >
          {TABS.map((t) => (
            <Tab key={t.id} value={t.id} label={`${t.label} (${counts[t.id]})`} />
          ))}
        </TabList>

        <div className="flex items-center gap-1.5">
          <Button
            size="sm"
            variant={view === "cards" ? "primary" : "secondary"}
            label="Bento"
            onClick={() => setView("cards")}
          />
          <Button
            size="sm"
            variant={view === "table" ? "primary" : "secondary"}
            label="Specs"
            onClick={() => setView("table")}
          />
        </div>

        <div className="w-full sm:ml-auto sm:w-[270px]">
          <TextInput
            type="search"
            label="Search projects"
            isLabelHidden
            startIcon="search"
            placeholder="Filter systems or stack…"
            enterKeyHint="search"
            value={query}
            onChange={(val) => setQuery(val)}
            width="100%"
          />
        </div>
      </div>

      {/* Bento Cards or Specs Table */}
      {view === "table" ? (
        <div className="mt-6">
          <Card padding={0} elevation="low">
            <div className="overflow-auto">
              <table className="w-full min-w-[720px] border-collapse text-left text-[14px]">
                <thead className="border-b border-[var(--color-border)] bg-[var(--color-background-body)] text-[12.5px] font-semibold text-[var(--color-text-secondary)]">
                  <tr>
                    <th className="px-4 py-3.5">System</th>
                    <th className="px-4 py-3.5">Discipline</th>
                    <th className="px-4 py-3.5">Status</th>
                    <th className="px-4 py-3.5">Core Stack</th>
                    <th className="px-4 py-3.5">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((p) => (
                    <tr
                      key={p.id}
                      onClick={() => setSelected(p)}
                      className="cursor-pointer border-b border-[var(--color-border)] last:border-b-0 transition-colors hover:bg-[var(--color-background-body)]/60"
                    >
                      <td className="px-4 py-3.5">
                        <b className="font-semibold">{p.name}</b>
                        <div className="text-[12.5px] text-[var(--color-text-secondary)]">{p.tagline}</div>
                      </td>
                      <td className="px-4 py-3.5 text-[var(--color-text-secondary)]">{p.categoryLabel}</td>
                      <td className="px-4 py-3.5">
                        <Badge variant={statusVariant(p.status)} label={p.status} />
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex flex-wrap gap-1.5">
                          {p.stack.slice(0, 3).map((s) => (
                            <Badge key={s} variant="neutral" label={s} />
                          ))}
                        </div>
                      </td>
                      <td className="px-4 py-3.5" onClick={(e) => e.stopPropagation()}>
                        {p.liveUrl ? (
                          <Button
                            size="sm"
                            variant="primary"
                            label="Live"
                            href={p.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          />
                        ) : (
                          <Button size="sm" variant="secondary" label="Inspect" onClick={() => setSelected(p)} />
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filtered.length === 0 && (
                <p className="p-10 text-center text-[var(--color-text-secondary)]">No matching projects.</p>
              )}
            </div>
          </Card>
        </div>
      ) : (
        <div className="pro-work-grid mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p, idx) => {
            const isHeroFeature = tab === "all" && !query && (idx === 0 || idx === filtered.length - 1);
            return (
              <div
                key={p.id}
                className={`pro-work-card flex h-full flex-col transition-transform duration-200 hover:-translate-y-1 ${
                  isHeroFeature ? "lg:col-span-2" : ""
                }`}
              >
                <ClickableCard
                  label={`Open ${p.name} case study`}
                  onClick={() => setSelected(p)}
                  elevation="low"
                  padding={5}
                  width="100%"
                  height="100%"
                >
                  <div className="flex h-full flex-col gap-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[12px] font-semibold text-[var(--color-text-secondary)]">
                        {p.categoryLabel} · {p.year}
                      </span>
                      <Badge variant={statusVariant(p.status)} label={p.status} />
                    </div>

                    <div className="h-[106px] overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-background-body)] px-3 py-2 text-[var(--color-text-primary)]">
                      <ProjectArtwork kind={p.art} accent={tokens.accent} />
                    </div>

                    <div className="flex items-center gap-3">
                      <span
                        className="grid h-10 w-10 shrink-0 place-items-center rounded-[11px] border border-white/15 font-display text-[13px] font-bold text-[#f5f5f7]"
                        style={{ backgroundColor: tokens.swatch }}
                      >
                        {initials(p.name)}
                      </span>
                      <div>
                        <h3 className="font-display text-[18px] font-bold leading-tight">{p.name}</h3>
                        <div className="text-[12.5px] font-medium" style={{ color: tokens.accent }}>
                          {p.metrics[0]?.v || p.categoryLabel}
                        </div>
                      </div>
                    </div>

                    <p className="text-[14.5px] leading-relaxed text-[var(--color-text-secondary)]">
                      {p.tagline}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {p.stack.slice(0, isHeroFeature ? 6 : 4).map((s) => (
                        <Badge key={s} variant="neutral" label={s} />
                      ))}
                    </div>

                    <div
                      className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-border)] pt-3"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Button size="sm" variant="ghost" label="Case study" onClick={() => setSelected(p)} />
                      <div className="flex gap-2">
                        {p.liveUrl && (
                          <Button
                            size="sm"
                            variant="primary"
                            label="Visit Live"
                            href={p.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          />
                        )}
                        {p.repoUrl && (
                          <Button
                            size="sm"
                            variant="secondary"
                            label="GitHub"
                            href={p.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          />
                        )}
                      </div>
                    </div>
                  </div>
                </ClickableCard>
              </div>
            );
          })}
          {filtered.length === 0 && (
            <div className="col-span-full rounded-2xl border border-dashed border-[var(--color-border)] p-12 text-center text-[var(--color-text-secondary)]">
              No projects match your filter.
            </div>
          )}
        </div>
      )}

      {selected && <ProjectDialog project={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
