"use client";
import { useState } from "react";
import { projects } from "@/data/portfolio";

export default function WorkShowcase() {
  const [selectedId, setSelectedId] = useState(projects[0].id);
  const [expanded, setExpanded] = useState(false);

  const selected = projects.find((p) => p.id === selectedId) ?? projects[0];

  const handleSelect = (id: string) => {
    setSelectedId(id);
    setExpanded(false);
  };

  return (
    <section id="work" className="bg-[#F8F7F4] py-20 text-[#111827] md:py-28">
      <div className="mx-auto max-w-[1260px] px-4 sm:px-7">
        <div className="max-w-[680px]">
          <h2 className="text-[clamp(40px,6vw,76px)] font-semibold leading-[1.02] tracking-[-0.045em] text-[#111827]">
            Selected Work
          </h2>
          <p className="mt-3 text-[17px] leading-relaxed text-[#4B5563]">
            A closer look at the problems I&apos;ve explored and the systems I&apos;ve built. Click any node on the map to inspect.
          </p>
        </div>

        {/* Selector Chips */}
        <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Projects">
          {projects.map((p) => {
            const active = p.id === selected.id;
            return (
              <button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSelect(p.id)}
                className={`rounded-full border px-3.5 py-1.5 font-mono text-[12px] transition-colors ${
                  active
                    ? "border-[#142E96] bg-[#142E96] text-white"
                    : "border-black/12 bg-white text-[#374151] hover:border-black/30"
                }`}
              >
                {p.shortLabel}
              </button>
            );
          })}
        </div>

        {/* Split Topographic Map + Project Inspector Card */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[1.08fr_0.92fr]">
          {/* Interactive Topographic Contour Field */}
          <div className="relative overflow-hidden rounded-2xl border border-black/12 bg-white p-4 sm:p-6">
            <div className="mb-3 flex items-center justify-between font-mono text-[11.5px] text-[#6B7280]">
              <span>project-topology · {projects.length} systems</span>
              <span>click node to focus</span>
            </div>

            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-black/8 bg-[#FCFCFA]">
              <svg
                viewBox="0 0 100 100"
                className="h-full w-full"
                preserveAspectRatio="none"
                aria-hidden
              >
                {/* Clean calm contour rings centered around key clusters */}
                {[
                  { cx: 28, cy: 42, rx: 12, ry: 9, c: "#1D4ED8", o: 0.14 },
                  { cx: 28, cy: 42, rx: 20, ry: 15, c: "#1D4ED8", o: 0.1 },
                  { cx: 28, cy: 42, rx: 29, ry: 22, c: "#111827", o: 0.08 },
                  { cx: 66, cy: 28, rx: 11, ry: 8, c: "#1D4ED8", o: 0.14 },
                  { cx: 66, cy: 28, rx: 19, ry: 14, c: "#111827", o: 0.08 },
                  { cx: 46, cy: 70, rx: 13, ry: 9, c: "#C2410C", o: 0.13 },
                  { cx: 46, cy: 70, rx: 22, ry: 16, c: "#111827", o: 0.07 },
                  { cx: 74, cy: 64, rx: 10, ry: 8, c: "#111827", o: 0.08 },
                ].map((el, i) => (
                  <ellipse
                    key={i}
                    cx={el.cx}
                    cy={el.cy}
                    rx={el.rx}
                    ry={el.ry}
                    fill="none"
                    stroke={el.c}
                    strokeOpacity={el.o}
                    strokeWidth="0.35"
                  />
                ))}

                {/* Subtle hairline grid connectors */}
                <path
                  d="M28 42 L66 28 L60 48 L46 70 L20 74 Z M40 22 L66 28 M60 48 L74 64"
                  fill="none"
                  stroke="#111827"
                  strokeOpacity="0.1"
                  strokeWidth="0.25"
                  strokeDasharray="1.2 1.2"
                />
              </svg>

              {/* Clickable Plotted Project Nodes */}
              {projects.map((p) => {
                const active = p.id === selected.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => handleSelect(p.id)}
                    style={{ left: `${p.mapX}%`, top: `${p.mapY}%` }}
                    className="group absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none"
                  >
                    <span className="flex flex-col items-center">
                      <span
                        className={`mb-1 whitespace-nowrap rounded-md border px-2 py-0.5 font-mono text-[11px] transition-all ${
                          active
                            ? "border-[#142E96] bg-white font-semibold text-[#111827]"
                            : "border-black/10 bg-white/90 text-[#4B5563] group-hover:border-black/30 group-hover:text-[#111827]"
                        }`}
                      >
                        {p.shortLabel}
                      </span>
                      <span
                        className={`block rounded-full border-2 border-white transition-all ${
                          active
                            ? "h-4.5 w-4.5 scale-125 bg-[#142E96] ring-4 ring-[#142E96]/20"
                            : "h-3 w-3 bg-[#111827]/70 group-hover:bg-[#142E96]"
                        }`}
                      />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Inspector Card */}
          <article className="flex flex-col justify-between rounded-2xl border border-black/12 bg-white p-6 sm:p-8">
            <div>
              <p className="font-mono text-[12px] text-[#6B7280]">
                {selected.slug} · {selected.category} · {selected.year}
              </p>
              <h3 className="mt-2 text-[26px] font-semibold tracking-[-0.03em] text-[#111827]">
                {selected.name}
              </h3>

              <div className="mt-5 flex items-baseline gap-4 border-y border-black/10 py-4">
                <span className="font-editorial-serif text-[clamp(44px,5vw,60px)] leading-none text-[#1D4ED8]">
                  {selected.metricValue}
                </span>
                <span className="max-w-[26ch] text-[13.5px] leading-snug text-[#4B5563]">
                  {selected.metricLabel}
                </span>
              </div>

              <p className="mt-5 text-[15.5px] leading-relaxed text-[#374151]">
                {selected.problem}
              </p>
              <p className="mt-3 text-[15.5px] leading-relaxed text-[#4B5563]">
                {selected.solution}
              </p>

              {/* Expandable How it was built */}
              <div className="mt-5">
                <button
                  type="button"
                  onClick={() => setExpanded((v) => !v)}
                  aria-expanded={expanded}
                  className="inline-flex items-center gap-2 font-mono text-[12.5px] font-medium text-[#111827] hover:text-[#142E96]"
                >
                  <span>{expanded ? "−" : "+"}</span>
                  <span>How it was built</span>
                </button>
                {expanded && (
                  <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[14px] leading-relaxed text-[#4B5563]">
                    {selected.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            <div className="mt-7 space-y-4">
              <div className="flex flex-wrap gap-1.5">
                {selected.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-black/12 bg-[#F8F7F4] px-2.5 py-1 font-mono text-[11.5px] text-[#374151]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {(selected.liveUrl || selected.repoUrl) && (
                <div className="flex flex-wrap gap-3 pt-1">
                  {selected.liveUrl && (
                    <a
                      href={selected.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#142E96] px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[#1E40AF]"
                    >
                      <span>Open Live</span>
                      <span aria-hidden>↗</span>
                    </a>
                  )}
                  {selected.repoUrl && (
                    <a
                      href={selected.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-black/15 px-4 py-2 font-mono text-[12.5px] font-medium text-[#111827] transition-colors hover:border-black/40"
                    >
                      <span>GitHub</span>
                      <span aria-hidden>↗</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
