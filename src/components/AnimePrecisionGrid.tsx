"use client";
import { useEffect, useRef } from "react";
import { animate, stagger, svg } from "animejs";
import { useReducedMotion } from "framer-motion";

const COLS = 12;
const ROWS = 5;
const TOTAL = COLS * ROWS;

export default function AnimePrecisionGrid({ phase }: { phase: number }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const root = wrapRef.current;
    if (!root || reduced) return;

    const cells = root.querySelectorAll<HTMLElement>(".anime-cell");
    const paths = svg.createDrawable(root.querySelectorAll<SVGGeometryElement>(".anime-wire"), 0, 0);

    const originMap: Array<"first" | "center" | "last"> = ["first", "center", "last"];
    const fromOrigin = originMap[phase % originMap.length];

    const cellAnim = animate(cells, {
      scale: [0.55, 1.12, 0.9],
      opacity: [0.22, 0.95, 0.38],
      backgroundColor:
        phase === 0
          ? ["rgba(126,226,176,0.22)", "#7ee2b0", "rgba(126,226,176,0.3)"]
          : phase === 1
          ? ["rgba(242,193,78,0.22)", "#f2c14e", "rgba(242,193,78,0.34)"]
          : ["rgba(126,226,176,0.22)", "#f6f3ec", "rgba(126,226,176,0.34)"],
      duration: 850,
      ease: "outExpo",
      delay: stagger(32, { grid: [COLS, ROWS], from: fromOrigin }),
    });

    const wireAnim = animate(paths, {
      draw: ["0 0", "0 1"],
      duration: 1100,
      ease: "outCubic",
      delay: stagger(110),
    });

    return () => {
      cellAnim.revert();
      wireAnim.revert();
    };
  }, [phase, reduced]);

  return (
    <div
      ref={wrapRef}
      aria-hidden
      className="relative overflow-hidden rounded-2xl border border-white/15 bg-black/25 p-4 backdrop-blur-sm"
    >
      <div className="mb-3 flex items-center justify-between text-[11.5px] font-semibold text-[#f6f3ec]/75">
        <span>Anime.js Signal Matrix</span>
        <span className="text-[#f2c14e]">Phase 0{phase + 1} Active</span>
      </div>

      {/* Interactive SVG signal circuit drawn with animejs svg.createDrawable */}
      <svg
        viewBox="0 0 360 56"
        className="mb-3 h-12 w-full overflow-visible"
        fill="none"
      >
        <path
          className="anime-wire"
          d="M 10 42 L 74 42 L 106 16 L 182 16 L 214 38 L 284 38 L 350 14"
          stroke="#7ee2b0"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          className="anime-wire"
          d="M 10 20 L 92 20 L 128 44 L 228 44 L 260 18 L 350 18"
          stroke="#f2c14e"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeOpacity="0.85"
        />
      </svg>

      {/* 12x5 radial stagger grid */}
      <div className="grid grid-cols-12 gap-1.5">
        {Array.from({ length: TOTAL }).map((_, idx) => (
          <span
            key={idx}
            className="anime-cell h-2.5 rounded-[3px] bg-[#7ee2b0]/30"
          />
        ))}
      </div>
    </div>
  );
}
