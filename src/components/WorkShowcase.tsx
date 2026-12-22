"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import { Badge } from "@astryxdesign/core/Badge";
import { Button } from "@astryxdesign/core/Button";
import { Card } from "@astryxdesign/core/Card";
import { ClickableCard } from "@astryxdesign/core/ClickableCard";
import { Tab, TabList } from "@astryxdesign/core/TabList";
import { TextInput } from "@astryxdesign/core/TextInput";
import { Theme } from "@astryxdesign/core/theme";
import { themes, defaultThemeSlug } from "@/astryx-themes";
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

export default function WorkShowcase() {
  const rootRef = useRef<HTMLElement>(null);
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("all");
  const [view, setView] = useState<"cards" | "table">("cards");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const prefersReduced = useReducedMotion();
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
    if (prefersReduced || !rootRef.current) return;

    let cancelled = false;
    let revert: (() => void) | null = null;

    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ default: gsap }, { ScrollTrigger }]) => {
      if (cancelled || !rootRef.current) return;
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        gsap.fromTo(
          ".work-poster-heading",
          { x: -18 },
          {
            x: 18,
            ease: "none",
            scrollTrigger: {
              trigger: rootRef.current,
              start: "top bottom",
              end: "top 20%",
              scrub: true,
            },
          }
        );
      }, rootRef);

      ScrollTrigger.refresh();
      revert = () => ctx.revert();
    });

    return () => {
      cancelled = true;
      revert?.();
    };
  }, [prefersReduced]);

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
    <Theme theme={themes[defaultThemeSlug]} mode="dark">
      <section
        ref={rootRef}
        id="work"
        className="bg-[#0E0E0E] py-20 text-[#EDEAE3] md:py-28"
      >
        <div className="mx-auto max-w-[1220px] px-4 sm:px-7">
          {/* Editorial Poster Header */}
          <div className="flex flex-col justify-between gap-6 border-b border-white/15 pb-8 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono-label text-[12px] uppercase tracking-[0.14em]" style={{ color: tokens.accentDarkText }}>
                [ SELECTED WORK · 2023 – 2026 ]
              </p>
              <h2 className="work-poster-heading mt-2 font-poster text-[clamp(56px,9vw,120px)] font-extrabold uppercase leading-[0.86] tracking-[-0.01em] text-[#EDEAE3]">
                SELECTED WORK
              </h2>
            </div>

            <p className="max-w-[440px] text-[15px] leading-relaxed text-[#A19F98]">
              Production AI platforms, ML healthcare models, computer vision research, field PWAs, and live fintech tools.
            </p>
          </div>

          {/* Filter Tabs + View Switch + Search */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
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
                label="Cards"
                onClick={() => setView("cards")}
              />
              <Button
                size="sm"
                variant={view === "table" ? "primary" : "secondary"}
                label="Index"
                onClick={() => setView("table")}
              />
            </div>

            <div className="w-full sm:ml-auto sm:w-[260px]">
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

          {/* Cards Grid or Specs Index */}
          {view === "table" ? (
            <div className="mt-7">
              <Card padding={0} elevation="low">
                <div className="overflow-auto">
                  <table className="w-full min-w-[720px] border-collapse text-left text-[14px]">
                    <thead className="border-b border-[var(--color-border)] bg-[#141417] font-mono-label text-[11.5px] uppercase tracking-wider text-[#A19F98]">
                      <tr>
                        <th className="px-4 py-3.5">System</th>
                        <th className="px-4 py-3.5">Discipline</th>
                        <th className="px-4 py-3.5">Status</th>
                        <th className="px-4 py-3.5">Stack</th>
                        <th className="px-4 py-3.5">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.map((p) => (
                        <tr
                          key={p.id}
                          onClick={() => setSelected(p)}
                          className="cursor-pointer border-b border-[var(--color-border)] last:border-b-0 transition-colors hover:bg-white/[0.04]"
                        >
                          <td className="px-4 py-3.5">
                            <b className="font-display text-[16px] font-bold">{p.name}</b>
                            <div className="text-[12.5px] text-[#A19F98]">{p.tagline}</div>
                          </td>
                          <td className="px-4 py-3.5 font-mono-label text-[12px] text-[#A19F98]">
                            {p.categoryLabel} · {p.year}
                          </td>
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
                    <p className="p-10 text-center text-[#A19F98]">No matching projects.</p>
                  )}
                </div>
              </Card>
            </div>
          ) : (
            <div className="pro-work-grid mt-7 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((p, idx) => {
                const isHeroFeature = tab === "all" && !query && (idx === 0 || idx === filtered.length - 1);
                return (
                  <motion.div
                    key={p.id}
                    initial={prefersReduced ? false : { y: 24, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{
                      duration: 0.45,
                      delay: prefersReduced ? 0 : Math.min(idx % 3, 2) * 0.06,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    whileHover={prefersReduced ? undefined : { y: -5 }}
                    className={`pro-work-card flex h-full flex-col ${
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
                          <span className="font-mono-label text-[11.5px] uppercase tracking-wider text-[#A19F98]">
                            {p.year} ▪ {p.categoryLabel}
                          </span>
                          <Badge variant={statusVariant(p.status)} label={p.status} />
                        </div>

                        <div className="h-[104px] overflow-hidden rounded-xl border border-white/10 bg-[#0E0E0E] px-3 py-2 text-[#EDEAE3]">
                          <ProjectArtwork kind={p.art} accent={tokens.swatch} />
                        </div>

                        <div className="flex items-baseline justify-between gap-3">
                          <h3 className="font-poster text-[34px] font-extrabold uppercase leading-none tracking-wide text-[#EDEAE3]">
                            {p.name}
                          </h3>
                          <span
                            className="shrink-0 font-mono-label text-[11.5px] font-semibold"
                            style={{ color: tokens.accentDarkText }}
                          >
                            {p.metrics[0]?.v}
                          </span>
                        </div>

                        <p className="text-[14.5px] leading-relaxed text-[#A19F98]">{p.tagline}</p>

                        <div className="flex flex-wrap gap-1.5">
                          {p.stack.slice(0, isHeroFeature ? 6 : 4).map((s) => (
                            <Badge key={s} variant="neutral" label={s} />
                          ))}
                        </div>

                        <div
                          className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <Button size="sm" variant="ghost" label="Read case study →" onClick={() => setSelected(p)} />
                          <div className="flex gap-2">
                            {p.liveUrl && (
                              <Button
                                size="sm"
                                variant="primary"
                                label="Open ↗"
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
                  </motion.div>
                );
              })}
              {filtered.length === 0 && (
                <div className="col-span-full rounded-2xl border border-dashed border-white/15 p-12 text-center text-[#A19F98]">
                  No projects match your filter.
                </div>
              )}
            </div>
          )}
        </div>

        {selected && <ProjectDialog project={selected} onClose={() => setSelected(null)} />}
      </section>
    </Theme>
  );
}
