"use client";
import { useEffect, useMemo, useState } from "react";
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
    <section id="work" className="mx-auto max-w-[1280px] px-4 pb-10 pt-20 sm:px-7 md:pt-24">
      <div>
        <p className="text-[13px] font-semibold text-[#2563eb]">Selected work</p>
        <h2 className="mt-2 font-display text-[clamp(30px,4vw,48px)] font-bold leading-[1.06] tracking-[-0.025em]">
          Systems Built &amp; Shipped
        </h2>
        <p className="mt-2.5 max-w-[600px] text-[var(--color-text-secondary)]">
          Enterprise AI platforms, executive analytics, field PWAs, and personal full-stack products. Click any item for architecture notes and live links.
        </p>
      </div>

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
                      className="cursor-pointer border-b border-[var(--color-border)] last:border-b-0 transition-colors hover:bg-[var(--color-background-body)]/60"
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
                          variant={p.status === "Active" ? "warning" : "info"}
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
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <div
              key={p.id}
              className="flex h-full flex-col transition-transform duration-150 hover:-translate-y-0.5"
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
                    <Badge
                      variant={p.status === "Active" ? "warning" : "info"}
                      label={p.status}
                    />
                  </div>

                  <div className="h-[104px] overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-background-body)] px-3 py-2">
                    <ProjectArtwork kind={p.art} />
                  </div>

                  <div className="flex items-center gap-3">
                    <span
                      className="grid h-10 w-10 shrink-0 place-items-center rounded-[11px] font-display text-[14px] font-bold text-[#f8fafc]"
                      style={{ backgroundColor: colorFor(p.name) }}
                    >
                      {initials(p.name)}
                    </span>
                    <div>
                      <h3 className="text-[17.5px] font-semibold leading-tight">{p.name}</h3>
                      <div className="text-[12.5px] text-[var(--color-text-secondary)]">
                        {p.metrics[0]?.v || projectCategoryFallback(p)}
                      </div>
                    </div>
                  </div>

                  <p className="text-[14.5px] leading-relaxed text-[var(--color-text-secondary)]">
                    {p.tagline}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {p.stack.slice(0, 4).map((s) => (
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
          ))}
          {filtered.length === 0 && (
            <div className="col-span-full rounded-2xl border border-dashed border-[var(--color-border)] p-12 text-center text-[var(--color-text-secondary)]">
              No projects match your filter.
            </div>
          )}
        </div>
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

function projectCategoryFallback(p: ProjectItem) {
  return p.categoryLabel;
}
