"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import { Badge } from "@astryxdesign/core/Badge";
import { Button } from "@astryxdesign/core/Button";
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

const FLAGSHIP_IDS = ["sc360", "craftlens", "dj-finvault", "scpro"] as const;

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
          { x: -16 },
          {
            x: 16,
            ease: "none",
            scrollTrigger: {
              trigger: rootRef.current,
              start: "top bottom",
              end: "top 25%",
              scrub: true,
            },
          }
        );

        gsap.utils.toArray<HTMLElement>(".flagship-panel").forEach((panel) => {
          gsap.fromTo(
            panel,
            { scale: 0.96, y: 24 },
            {
              scale: 1,
              y: 0,
              ease: "none",
              scrollTrigger: {
                trigger: panel,
                start: "top 92%",
                end: "top 45%",
                scrub: true,
              },
            }
          );
        });
      }, rootRef);

      ScrollTrigger.refresh();
      revert = () => ctx.revert();
    });

    return () => {
      cancelled = true;
      revert?.();
    };
  }, [prefersReduced]);

  const flagships = useMemo(
    () => FLAGSHIP_IDS.map((id) => projects.find((p) => p.id === id)).filter(Boolean) as ProjectItem[],
    []
  );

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
              Four flagship internal &amp; production platforms, followed by our full ML, computer vision, and SQL index.
            </p>
          </div>

          {/* 4 Monumental Split Flagship Showcases (tidy-nectarine / gojett style — no badge clutter) */}
          <div className="mt-10 grid gap-6">
            {flagships.map((p, idx) => (
              <motion.article
                key={p.id}
                data-cursor="view"
                onClick={() => setSelected(p)}
                whileHover={prefersReduced ? undefined : { y: -4 }}
                transition={{ type: "spring", stiffness: 320, damping: 26 }}
                className="flagship-panel group cursor-pointer rounded-2xl border border-white/15 bg-[#151518] p-6 transition-colors hover:border-white/30 md:p-10"
              >
                <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.08fr_0.92fr]">
                  <div>
                    <div className="flex items-center gap-3 font-mono-label text-[12px] uppercase tracking-wider text-[#A19F98]">
                      <span style={{ color: tokens.accentDarkText }}>
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span>▪</span>
                      <span>{p.year}</span>
                      <span>▪</span>
                      <span>{p.categoryLabel}</span>
                    </div>

                    <h3 className="mt-3 font-poster text-[clamp(42px,5.6vw,74px)] font-extrabold uppercase leading-[0.9] tracking-wide text-[#EDEAE3]">
                      {p.name}
                    </h3>

                    <p className="mt-3 max-w-[54ch] text-[16px] leading-relaxed text-[#A19F98]">
                      {p.tagline} {p.summary}
                    </p>

                    <div className="mt-6 grid grid-cols-3 gap-4 border-y border-white/10 py-4">
                      {p.metrics.map((m) => (
                        <div key={m.k}>
                          <b className="block font-display text-[17px] font-bold text-[#EDEAE3] md:text-[20px]">
                            {m.v}
                          </b>
                          <span className="font-mono-label text-[11px] uppercase tracking-wider text-[#A19F98]">
                            {m.k}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div
                      className="mt-6 flex flex-wrap items-center gap-3"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        type="button"
                        onClick={() => setSelected(p)}
                        className="inline-flex items-center gap-2.5 rounded-full bg-[#EDEAE3] py-2 pl-4 pr-2 text-[13.5px] font-semibold text-[#121212] transition-colors hover:bg-white"
                      >
                        <span>Read case study</span>
                        <span
                          className="grid h-6 w-6 place-items-center rounded-full text-[13px] text-white transition-transform group-hover:translate-x-0.5"
                          style={{ backgroundColor: tokens.swatch }}
                          aria-hidden
                        >
                          →
                        </span>
                      </button>

                      {p.liveUrl && (
                        <Button
                          size="sm"
                          variant="secondary"
                          label="Open Live ↗"
                          href={p.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        />
                      )}
                    </div>
                  </div>

                  {/* Large Architectural Vector Canvas */}
                  <div className="flex h-[200px] items-center justify-center rounded-xl border border-white/10 bg-[#0E0E0E] p-6 text-[#EDEAE3] md:h-[248px]">
                    <ProjectArtwork kind={p.art} accent={tokens.swatch} />
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {/* All Projects & Research Ruled Index (10 systems cleanly scannable) */}
          <div className="mt-20 border-t border-white/20 pt-12">
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div>
                <span className="font-mono-label text-[12px] uppercase tracking-[0.14em]" style={{ color: tokens.accentDarkText }}>
                  [ FULL SYSTEM ARCHIVE ]
                </span>
                <h3 className="mt-1 font-poster text-[clamp(36px,5vw,60px)] font-extrabold uppercase leading-none text-[#EDEAE3]">
                  ALL PROJECTS ({projects.length})
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-3">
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

                <div className="w-full sm:w-[230px]">
                  <TextInput
                    type="search"
                    label="Search projects"
                    isLabelHidden
                    startIcon="search"
                    placeholder="Filter archive…"
                    enterKeyHint="search"
                    value={query}
                    onChange={(val) => setQuery(val)}
                    width="100%"
                  />
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-white/15">
              {filtered.map((p, idx) => (
                <div
                  key={p.id}
                  onClick={() => setSelected(p)}
                  data-cursor="view"
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelected(p);
                    }
                  }}
                  className="group grid cursor-pointer grid-cols-1 items-center gap-3 border-b border-white/12 py-4 transition-colors hover:bg-white/[0.03] md:grid-cols-[120px_260px_1fr_auto] md:gap-6"
                >
                  <span className="font-mono-label text-[12px] text-[#A19F98]">
                    {String(idx + 1).padStart(2, "0")} · {p.year}
                  </span>
                  <span className="font-display text-[18px] font-bold text-[#EDEAE3] transition-transform duration-200 group-hover:translate-x-1">
                    {p.name}
                  </span>
                  <span className="truncate text-[14px] text-[#A19F98]">{p.tagline}</span>
                  <div className="flex items-center gap-3 md:justify-end">
                    <Badge variant={statusVariant(p.status)} label={p.status} />
                    <span
                      aria-hidden
                      className="grid h-8 w-8 place-items-center rounded-full border border-white/20 text-[13px] text-[#EDEAE3] transition-all duration-200 group-hover:rotate-45 group-hover:bg-[#EDEAE3] group-hover:text-[#121212]"
                    >
                      ↗
                    </span>
                  </div>
                </div>
              ))}
              {filtered.length === 0 && (
                <p className="py-10 text-center text-[#A19F98]">No matching projects.</p>
              )}
            </div>
          </div>
        </div>

        {selected && <ProjectDialog project={selected} onClose={() => setSelected(null)} />}
      </section>
    </Theme>
  );
}
