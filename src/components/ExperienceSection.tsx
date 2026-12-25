"use client";
import { useState } from "react";
import { education, experience } from "@/data/portfolio";

export default function ExperienceSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = experience[activeIdx];

  return (
    <section id="experience" className="bg-[#F8F7F4] py-20 text-[#111827] md:py-28">
      <div className="mx-auto max-w-[1260px] px-4 sm:px-7">
        <h2 className="max-w-[820px] text-[clamp(36px,5.4vw,66px)] font-semibold leading-[1.06] tracking-[-0.045em] text-[#111827]">
          Work that <span className="highlighter">moved a number.</span>
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          {/* Left Timeline List with Terracotta Indicator */}
          <div className="border-t border-black/12">
            {experience.map((item, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={`${item.role}-${item.org}`}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`relative grid w-full grid-cols-[56px_1fr] items-start gap-4 border-b border-black/12 py-5 text-left transition-colors ${
                    active ? "text-[#111827]" : "text-[#6B7280] hover:text-[#111827]"
                  }`}
                >
                  <span className="pt-0.5 font-mono text-[12px] text-[#6B7280]">{item.year}</span>
                  <div className="relative pl-5">
                    <span
                      aria-hidden
                      className={`absolute bottom-0 left-0 top-0 w-[3px] transition-colors ${
                        active ? "bg-[#C2410C]" : "bg-[#D6D3CD]"
                      }`}
                    />
                    {active && (
                      <span
                        aria-hidden
                        className="absolute -left-[4px] top-2 h-[11px] w-[11px] rounded-full border-2 border-[#F8F7F4] bg-[#142E96]"
                      />
                    )}
                    <b className="block text-[17px] font-semibold leading-snug">{item.role}</b>
                    <span className="mt-0.5 block text-[13.5px] text-[#6B7280]">{item.org}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Massive Instrument Serif Cobalt Number */}
          <div className="rounded-2xl border border-black/10 bg-white p-8 sm:p-10">
            <div className="font-editorial-serif text-[clamp(76px,11vw,138px)] leading-[0.88] tracking-[-0.02em] text-[#1D4ED8]">
              {current.bigNumber}
            </div>
            <p className="mt-4 text-[17px] font-medium leading-snug text-[#4B5563]">
              {current.bigLabel}
            </p>
            <p className="mt-5 max-w-[54ch] text-[15px] leading-relaxed text-[#4B5563]">
              {current.summary}
            </p>
            <p className="mt-5 border-t border-black/10 pt-4 font-mono text-[12px] text-[#6B7280]">
              {current.stack}
            </p>
          </div>
        </div>

        {/* Genuine Education Strip */}
        <div className="mt-16 grid grid-cols-1 gap-4 border-t border-black/12 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {education.map((edu) => (
            <div key={`${edu.degree}-${edu.institution}`} className="flex flex-col justify-between gap-1">
              <span className="font-mono text-[11.5px] text-[#6B7280]">{edu.period}</span>
              <b className="text-[15px] font-semibold leading-snug text-[#111827]">{edu.degree}</b>
              <span className="text-[13px] text-[#4B5563]">{edu.institution}</span>
              <span className="mt-1 font-mono text-[12px] font-semibold text-[#142E96]">{edu.score}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
