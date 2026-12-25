"use client";
import { useState } from "react";
import { researchItems } from "@/data/portfolio";

function ResearchVisual({ kind, split, accent }: { kind: string; split: number; accent: string }) {
  return (
    <div className="relative h-full w-full select-none overflow-hidden rounded-xl border border-black/10 bg-[#111827]">
      {/* Left: Raw / Before */}
      <div className="absolute inset-0 flex items-center justify-center bg-[#1F2937] p-6">
        <svg viewBox="0 0 400 260" className="h-full w-full opacity-55" aria-hidden>
          {kind === "parking" && (
            <>
              {[0, 1, 2, 3].map((c) =>
                [0, 1].map((r) => (
                  <rect
                    key={`${c}-${r}`}
                    x={36 + c * 86}
                    y={38 + r * 112}
                    width="64"
                    height="76"
                    rx="4"
                    fill="none"
                    stroke="#9CA3AF"
                    strokeWidth="2"
                    strokeDasharray="6 4"
                  />
                ))
              )}
            </>
          )}
          {kind === "rfid" && (
            <>
              {[48, 86, 124, 162, 200].map((y) => (
                <rect key={y} x="48" y={y} width="304" height="16" rx="4" fill="#6B7280" fillOpacity="0.45" />
              ))}
            </>
          )}
          {kind === "maternal" && (
            <path
              d="M20 140 L60 120 L100 165 L140 110 L180 150 L220 130 L260 160 L300 115 L340 148 L380 132"
              fill="none"
              stroke="#9CA3AF"
              strokeWidth="2.5"
            />
          )}
          {kind === "medical" && (
            <>
              <circle cx="200" cy="130" r="82" fill="#374151" />
              <ellipse cx="222" cy="116" rx="22" ry="16" fill="#4B5563" />
            </>
          )}
        </svg>
      </div>

      {/* Right: Detected / Enhanced (clipped cleanly by split %) */}
      <div
        className="absolute inset-0 flex items-center justify-center bg-[#F8F7F4] p-6"
        style={{ clipPath: `inset(0 0 0 ${split}%)` }}
      >
        <svg viewBox="0 0 400 260" className="h-full w-full" aria-hidden>
          {kind === "parking" && (
            <>
              {[0, 1, 2, 3].map((c) =>
                [0, 1].map((r) => {
                  const occupied = (c + r) % 3 === 0;
                  return (
                    <g key={`${c}-${r}`}>
                      <rect
                        x={36 + c * 86}
                        y={38 + r * 112}
                        width="64"
                        height="76"
                        rx="6"
                        fill={occupied ? "#FDE8E2" : "#DBEAFE"}
                        stroke={occupied ? "#C2410C" : "#142E96"}
                        strokeWidth="2.5"
                      />
                      <text
                        x={68 + c * 86}
                        y={81 + r * 112}
                        textAnchor="middle"
                        fill={occupied ? "#C2410C" : "#142E96"}
                        fontSize="11"
                        fontWeight="700"
                        fontFamily="monospace"
                      >
                        {occupied ? "FULL" : "OPEN"}
                      </text>
                    </g>
                  );
                })
              )}
            </>
          )}
          {kind === "rfid" && (
            <>
              {[48, 86, 124, 162, 200].map((y, i) => (
                <g key={y}>
                  <rect x="48" y={y} width="240" height="16" rx="4" fill="#111827" fillOpacity="0.12" />
                  <rect x="48" y={y} width={160 + (i % 3) * 28} height="16" rx="4" fill={accent} />
                  <circle cx="322" cy={y + 8} r="8" fill="#0F766E" />
                </g>
              ))}
            </>
          )}
          {kind === "maternal" && (
            <>
              <path
                d="M20 175 C 90 165, 140 130, 210 112 S 320 68, 380 56"
                fill="none"
                stroke={accent}
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <circle cx="300" cy="76" r="8" fill={accent} />
              <circle cx="300" cy="76" r="18" fill="none" stroke={accent} strokeOpacity="0.35" strokeWidth="2" />
            </>
          )}
          {kind === "medical" && (
            <>
              <circle cx="200" cy="130" r="82" fill="#E5E7EB" stroke="#111827" strokeWidth="2" />
              <ellipse cx="222" cy="116" rx="22" ry="16" fill="#FDE087" stroke="#C2410C" strokeWidth="2.5" />
              <rect x="192" y="92" width="60" height="48" rx="4" fill="none" stroke={accent} strokeWidth="2" strokeDasharray="4 3" />
            </>
          )}
        </svg>
      </div>

      {/* Divider handle */}
      <div
        className="pointer-events-none absolute inset-y-0 w-[2px] bg-[#142E96]"
        style={{ left: `${split}%` }}
      >
        <div className="absolute left-1/2 top-1/2 grid h-9 w-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-black/15 bg-white font-mono text-[11px] font-bold text-[#111827] shadow-sm">
          ↔
        </div>
      </div>
    </div>
  );
}

export default function ResearchSection() {
  const [activeId, setActiveId] = useState(researchItems[0].id);
  const [split, setSplit] = useState(48);

  const active = researchItems.find((r) => r.id === activeId) ?? researchItems[0];

  return (
    <section id="research" className="bg-[#F8F7F4] py-20 text-[#111827] md:py-28">
      <div className="mx-auto grid max-w-[1260px] grid-cols-1 gap-10 px-4 sm:px-7 lg:grid-cols-[0.88fr_1.12fr] lg:items-center">
        <div>
          <h2 className="text-[clamp(38px,5vw,64px)] font-semibold leading-[1.03] tracking-[-0.04em] text-[#111827]">
            Research
          </h2>

          <div className="mt-8 border-t border-black/12">
            {researchItems.map((item) => {
              const isSelected = item.id === active.id;
              return (
                <div key={item.id} className="border-b border-black/12 py-4">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveId(item.id);
                      setSplit(48);
                    }}
                    className={`w-full text-left transition-colors ${
                      isSelected ? "text-[#111827]" : "text-[#4B5563] hover:text-[#111827]"
                    }`}
                  >
                    <span
                      className={`block font-mono text-[12px] font-medium ${
                        isSelected ? "text-[#9A3412]" : "text-[#4B5563]"
                      }`}
                    >
                      {item.shortLabel}
                    </span>
                  </button>
                  {isSelected && (
                    <div className="mt-2 space-y-2.5">
                      <h3 className="text-[24px] font-semibold leading-tight tracking-[-0.025em] text-[#111827]">
                        {item.title}
                      </h3>
                      <p className="text-[15px] leading-relaxed text-[#4B5563]">{item.summary}</p>
                      <p className="font-mono text-[12px] text-[#4B5563]">{item.meta}</p>
                      {item.linkUrl && (
                        <a
                          href={item.linkUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[32px] items-center font-mono text-[12.5px] font-semibold text-[#142E96] underline underline-offset-4 hover:text-[#1E40AF]"
                        >
                          {item.linkLabel}
                        </a>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Interactive Before / After Comparison Showcase */}
        <div className="rounded-2xl border border-black/12 bg-white p-4 sm:p-5">
          <div className="relative h-[300px] sm:h-[360px]">
            <ResearchVisual kind={active.kind} split={split} accent={active.accent} />

            <span className="pointer-events-none absolute left-3 top-3 rounded-md bg-white/95 px-2.5 py-1 font-mono text-[11px] font-medium text-[#111827]">
              {active.beforeLabel}
            </span>
            <span className="pointer-events-none absolute right-3 top-3 rounded-md bg-white/95 px-2.5 py-1 font-mono text-[11px] font-medium text-[#111827]">
              {active.afterLabel}
            </span>

            <input
              type="range"
              min={8}
              max={92}
              value={split}
              onChange={(e) => setSplit(Number(e.target.value))}
              aria-label="Compare raw input and processed output"
              className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
            />
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 font-mono text-[11.5px] text-[#6B7280]">
            <span>{active.caption}</span>
            <span>drag slider to compare</span>
          </div>
        </div>
      </div>
    </section>
  );
}
