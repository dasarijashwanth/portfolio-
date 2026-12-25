"use client";
import { profile } from "@/data/portfolio";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[96svh] flex-col items-center justify-center bg-[#F8F7F4] px-4 pb-12 pt-28 text-center text-[#111827] sm:px-7"
    >
      <div className="mx-auto max-w-[980px]">
        <h1 className="text-[clamp(36px,5.6vw,76px)] font-semibold leading-[1.07] tracking-[-0.045em] text-[#111827]">
          {profile.heroLines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
          <span className="mt-1 inline-block">
            <span className="highlighter">{profile.heroHighlight}</span>
          </span>
        </h1>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 font-mono text-[12px] text-[#4B5563] transition-colors hover:text-[#111827]"
      >
        <span>Scroll to explore</span>
        <span className="scroll-cue-line block h-7 w-[1.5px] bg-[#142E96]" aria-hidden />
      </a>
    </section>
  );
}
