"use client";
import { useState } from "react";
import { toolkitGroups } from "@/data/portfolio";

const SYSTEM_BARS = [
  { label: "SC360", h: 92 },
  { label: "CL", h: 86 },
  { label: "FV", h: 96 },
  { label: "PRO", h: 72 },
  { label: "RCH", h: 82 },
  { label: "PRK", h: 68 },
  { label: "MAT", h: 60 },
  { label: "CNN", h: 58 },
  { label: "SQL", h: 52 },
  { label: "MCP", h: 76 },
  { label: "QMS", h: 48 },
  { label: "APF", h: 64 },
  { label: "N8N", h: 54 },
  { label: "DD", h: 78 },
];

export default function ToolkitSection() {
  const [selectedTool, setSelectedTool] = useState<{ name: string; where: string } | null>({
    name: "Claude API",
    where: "CraftLens, StylecraftReach & LinkedIn workflow",
  });

  return (
    <section id="toolkit" className="bg-[#F8F7F4] py-20 text-[#111827] md:py-28">
      <div className="mx-auto max-w-[1260px] px-4 sm:px-7">
        <h2 className="max-w-[780px] text-[clamp(36px,5.4vw,66px)] font-semibold leading-[1.04] tracking-[-0.045em] text-[#111827]">
          Tools, linked to where they were used.
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {toolkitGroups.map((group) => (
            <div key={group.title} className="border-t-2 border-[#111827] pt-5">
              <h3 className="text-[19px] font-semibold tracking-tight text-[#111827]">
                {group.title}
              </h3>
              <p className="mt-1 text-[13.5px] text-[#6B7280]">{group.subtitle}</p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {group.tools.map((tool) => {
                  const active = selectedTool?.name === tool.name;
                  return (
                    <button
                      key={tool.name}
                      type="button"
                      onClick={() => setSelectedTool(tool)}
                      className={`rounded-md border px-2.5 py-1 font-mono text-[12px] transition-colors ${
                        active
                          ? "border-[#142E96] bg-[#142E96] text-white"
                          : "border-black/12 bg-white text-[#374151] hover:border-black/35"
                      }`}
                    >
                      {tool.name}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Linked usage note */}
        <div className="mt-8 rounded-xl border border-black/10 bg-white px-5 py-3.5 font-mono text-[12.5px] text-[#4B5563]">
          <span className="font-semibold text-[#111827]">{selectedTool?.name}:</span>{" "}
          {selectedTool?.where}
        </div>

        {/* Terracotta Shipped Systems Chart */}
        <div className="mt-16">
          <div className="flex flex-wrap items-baseline gap-3">
            <span className="font-editorial-serif text-[clamp(48px,6vw,72px)] leading-none text-[#1D4ED8]">
              10+
            </span>
            <span className="text-[15px] text-[#4B5563]">
              production AI platforms, ML models, PWAs &amp; scheduled pipelines
            </span>
          </div>

          <div className="mt-6 flex h-[110px] items-end gap-1.5 sm:gap-2" aria-hidden>
            {SYSTEM_BARS.map((bar) => (
              <div
                key={bar.label}
                title={bar.label}
                className="flex-1 rounded-t-[3px] bg-[#C2410C] transition-opacity hover:opacity-75"
                style={{ height: `${bar.h}%` }}
              />
            ))}
          </div>
          <div className="mt-2 h-[1px] w-full bg-black/15" />
        </div>
      </div>
    </section>
  );
}
