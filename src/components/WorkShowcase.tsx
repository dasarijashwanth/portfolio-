"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { Badge } from "@astryxdesign/core/Badge";
import { Button } from "@astryxdesign/core/Button";
import { Card } from "@astryxdesign/core/Card";
import { ClickableCard } from "@astryxdesign/core/ClickableCard";
import { Dialog, DialogHeader } from "@astryxdesign/core/Dialog";
import { Tab, TabList } from "@astryxdesign/core/TabList";
import { TextInput } from "@astryxdesign/core/TextInput";
import { projects, type ProjectItem } from "@/data/portfolio";
import ProjectArtwork from "@/components/ProjectArtwork";

const TABS = [
  { id: "all", label: "All" },
  { id: "ai", label: "AI & Intel" },
  { id: "fullstack", label: "Full-Stack" },
  { id: "mobile", label: "Mobile & PWA" },
] as const;

const PALETTE = ["#0b3d2c", "#0e7a4f", "#234fb8", "#7e5700"];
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

export default function WorkShowcase() {
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("all");
  const [view, setView] = useState<"cards" | "table">("cards");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const onOpen = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      const found = projects.find((p) => p.id === id);
      if (found) setSelected(found);
    };
    window.addEventListener("open-project", onOpen);
    return () => window.removeEventListener("open-project", onOpen);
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
      id="work"
      data-shape-index="1"
      className="mx-auto max-w-[1280px] px-4 pb-10 pt-20 sm:px-7 md:pt-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      >
        <p className="text-[13px] font-semibold text-[var(--color-accent)]">Selected work</p>
        <h2
          data-skew
          className="mt-2 font-display text-[clamp(32px,4.2vw,52px)] font-semibold leading-[1.02] tracking-[-0.022em]"
        >
          Systems Built &amp; Shipped
        </h2>
        <p className="mt-2.5 max-w-[600px] text-[var(--color-text-secondary)]">
          Enterprise AI platforms, executive analytics, field PWAs, and personal full-stack products. Click any card for architecture notes and live links.
        </p>
      </motion.div>

      {/* Astryx TabList + View toggle + Search */}
      <div className="mt-7 flex flex-wrap items-center gap-3">
        <TabList
          value={tab}
          onChange={(v) => setTab(v as (typeof TABS)[number]["id"])}
          role="tablist"
          hasDivider
        >
          {TABS.map((t) => (
            <Tab
              key={t.id}
              value={t.id}
              label={`${t.label} (${counts[t.id]})`}
            />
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
            label="Table"
            onClick={() => setView("table")}
          />
        </div>

        <div className="w-full sm:ml-auto sm:w-[280px]">
          <TextInput
            type="search"
            label="Search projects"
            isLabelHidden
            startIcon="search"
            placeholder="Search projects or stack…"
            enterKeyHint="search"
            value={query}
            onChange={(val) => setQuery(val)}
            width="100%"
          />
        </div>
      </div>

      {/* Cards or Table */}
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
                    <th className="px-4 py-3.5">Links</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((p) => (
                    <tr
                      key={p.id}
                      onClick={() => setSelected(p)}
                      className="cursor-pointer border-b border-[var(--color-border)] last:border-b-0 hover:bg-[var(--color-background-body)]/60"
                    >
                      <td className="px-4 py-3.5">
                        <b className="font-semibold">{p.name}</b>
                        <div className="text-[12.5px] text-[var(--color-text-secondary)]">
                          {p.tagline}
                        </div>
                      </td>
                      <td className="px-4 py-3.5 text-[var(--color-text-secondary)]">
                        {p.categoryLabel}
                      </td>
                      <td className="px-4 py-3.5">
                        <Badge
                          variant={p.status === "Active" ? "yellow" : "green"}
                          label={p.status}
                        />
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
                          <span className="text-[13px] text-[var(--color-text-secondary)]">
                            Internal
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filtered.length === 0 && (
                <p className="p-10 text-center text-[var(--color-text-secondary)]">
                  No matching projects.
                </p>
              )}
            </div>
          </Card>
        </div>
      ) : (
        <motion.div
          layout
          className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((p) => (
              <TiltProjectCard key={p.id} project={p} onOpen={() => setSelected(p)} />
            ))}
          </AnimatePresence>
          {filtered.length === 0 && (
            <div className="col-span-full rounded-2xl border border-dashed border-[var(--color-border)] p-12 text-center text-[var(--color-text-secondary)]">
              No projects match your filter.
            </div>
          )}
        </motion.div>
      )}

      {/* Astryx accessible Dialog Case Study */}
      <Dialog
        isOpen={Boolean(selected)}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
        width={720}
        maxHeight="85dvh"
        purpose="info"
      >
        {selected && (
          <div>
            <DialogHeader
              title={selected.name}
              subtitle={`${selected.categoryLabel} · ${selected.year} · ${selected.status}`}
              onOpenChange={(open) => {
                if (!open) setSelected(null);
              }}
              hasDivider
            />
            <div className="mt-4 grid gap-4">
              <p className="text-[15.5px] text-[var(--color-text-secondary)]">
                {selected.summary}
              </p>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {selected.metrics.map((m) => (
                  <Card key={m.k} variant="muted" padding={3}>
                    <span className="block text-[12px] text-[var(--color-text-secondary)]">
                      {m.k}
                    </span>
                    <b className="text-[15.5px] font-semibold">{m.v}</b>
                  </Card>
                ))}
              </div>

              <div>
                <b className="mb-2 block text-[15px]">Architecture &amp; Outcomes</b>
                <ul className="list-disc space-y-1.5 pl-5 text-[14.5px] text-[var(--color-text-secondary)]">
                  {selected.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {selected.stack.map((s) => (
                  <Badge key={s} variant="neutral" label={s} />
                ))}
              </div>

              {(selected.liveUrl || selected.repoUrl) && (
                <div className="flex flex-wrap gap-2.5 pt-2">
                  {selected.liveUrl && (
                    <Button
                      variant="primary"
                      label="Open Live App"
                      href={selected.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    />
                  )}
                  {selected.repoUrl && (
                    <Button
                      variant="secondary"
                      label="View on GitHub"
                      href={selected.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    />
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </Dialog>
    </section>
  );
}

function TiltProjectCard({
  project,
  onOpen,
}: {
  project: ProjectItem;
  onOpen: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 200, damping: 20 });
  const sry = useSpring(ry, { stiffness: 200, damping: 20 });
  const [glare, setGlare] = useState({ x: 50, y: 0, show: false });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduced || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    ry.set((px - 0.5) * 6);
    rx.set((0.5 - py) * 6);
    setGlare({ x: px * 100, y: py * 100, show: true });
  };

  const handleLeave = () => {
    rx.set(0);
    ry.set(0);
    setGlare((g) => ({ ...g, show: false }));
  };

  return (
    <motion.div
      ref={ref}
      layout
      data-cursor="inspect"
      initial={{ opacity: 0, y: 20, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      style={{
        rotateX: srx,
        rotateY: sry,
        transformPerspective: 900,
      }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className="relative flex h-full flex-col rounded-2xl"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-10 rounded-2xl transition-opacity duration-300"
        style={{
          opacity: glare.show ? 1 : 0,
          background: `radial-gradient(420px circle at ${glare.x}% ${glare.y}%, rgba(242,193,78,0.16), transparent 46%)`,
        }}
      />

      <ClickableCard
        label={`Open ${project.name} case study`}
        onClick={onOpen}
        elevation="low"
        padding={5}
        width="100%"
        height="100%"
      >
        <div className="flex h-full flex-col gap-3.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[12px] font-semibold text-[var(--color-text-secondary)]">
              {project.categoryLabel} · {project.year}
            </span>
            <Badge
              variant={project.status === "Active" ? "yellow" : "green"}
              label={project.status}
            />
          </div>

          <div className="h-[108px] overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-background-body)] px-3 py-2">
            <ProjectArtwork kind={project.art} />
          </div>

          <div className="flex items-center gap-3">
            <span
              className="grid h-10 w-10 shrink-0 place-items-center rounded-[12px] font-display text-[15px] font-semibold text-[#f6f3ec]"
              style={{ backgroundColor: colorFor(project.name) }}
            >
              {initials(project.name)}
            </span>
            <div>
              <h3 className="text-[18px] font-semibold leading-tight">{project.name}</h3>
              <div className="text-[12.5px] text-[var(--color-text-secondary)]">
                {project.metrics[0]?.v || project.categoryLabel}
              </div>
            </div>
          </div>

          <p className="text-[14.5px] leading-relaxed text-[var(--color-text-secondary)]">
            {project.tagline}
          </p>

          <div className="flex flex-wrap gap-1.5">
            {project.stack.slice(0, 4).map((s) => (
              <Badge key={s} variant="neutral" label={s} />
            ))}
          </div>

          <div
            className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-border)] pt-3"
            onClick={(e) => e.stopPropagation()}
          >
            <Button size="sm" variant="ghost" label="Case study" onClick={onOpen} />
            <div className="flex gap-2">
              {project.liveUrl && (
                <Button
                  size="sm"
                  variant="primary"
                  label="Visit Live"
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              )}
              {project.repoUrl && (
                <Button
                  size="sm"
                  variant="secondary"
                  label="GitHub"
                  href={project.repoUrl}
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
}
