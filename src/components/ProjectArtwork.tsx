"use client";
import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import type { ProjectArtKind } from "@/data/portfolio";

export default function ProjectArtwork({ kind }: { kind: ProjectArtKind }) {
  const [mounted, setMounted] = useState(false);
  const reduced = useReducedMotion();
  useEffect(() => setMounted(true), []);
  const animate = mounted && !reduced;

  if (kind === "bars") {
    const hs = [34, 58, 44, 72, 62, 84, 76];
    return (
      <svg viewBox="0 0 260 96" className="h-full w-full" aria-hidden>
        {hs.map((h, i) => (
          <rect
            key={i}
            x={16 + i * 34}
            y={90 - h}
            width="20"
            height={h}
            rx="4"
            fill={i === 5 ? "#f2c14e" : "#0e7a4f"}
            opacity={0.38 + i * 0.08}
          >
            {animate && (
              <>
                <animate
                  attributeName="height"
                  values={`${h};${Math.round(h * 0.6)};${h}`}
                  dur="2.8s"
                  begin={`${i * 0.16}s`}
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="y"
                  values={`${90 - h};${90 - Math.round(h * 0.6)};${90 - h}`}
                  dur="2.8s"
                  begin={`${i * 0.16}s`}
                  repeatCount="indefinite"
                />
              </>
            )}
          </rect>
        ))}
      </svg>
    );
  }

  if (kind === "radar") {
    return (
      <svg viewBox="0 0 260 96" className="h-full w-full" aria-hidden>
        <g transform="translate(130 48)">
          {[14, 27, 40].map((r) => (
            <circle key={r} r={r} fill="none" stroke="#d5cfc0" />
          ))}
          <g>
            <path d="M0 0 L40 0 A40 40 0 0 0 28 -28 Z" fill="#0e7a4f" opacity="0.32" />
            {animate && (
              <animateTransform
                attributeName="transform"
                type="rotate"
                from="0"
                to="-360"
                dur="4.5s"
                repeatCount="indefinite"
              />
            )}
          </g>
          {[
            [20, -14],
            [-26, 9],
            [7, 29],
            [-12, -24],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="3.5" fill={i === 0 ? "#7e5700" : "#0e7a4f"}>
              {animate && (
                <animate
                  attributeName="opacity"
                  values="0.3;1;0.3"
                  dur="2.2s"
                  begin={`${i * 0.45}s`}
                  repeatCount="indefinite"
                />
              )}
            </circle>
          ))}
        </g>
      </svg>
    );
  }

  if (kind === "vault") {
    return (
      <svg viewBox="0 0 260 96" className="h-full w-full" aria-hidden>
        <path
          d="M12 74 C 48 68, 72 42, 108 48 S 164 16, 204 28 S 234 18, 248 12"
          fill="none"
          stroke="#0e7a4f"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M12 74 C 48 68, 72 42, 108 48 S 164 16, 204 28 S 234 18, 248 12 L248 90 L12 90 Z"
          fill="#0e7a4f"
          opacity="0.1"
        />
        <circle cx="204" cy="28" r="5" fill="#f2c14e" stroke="#0b3d2c" strokeWidth="2">
          {animate && (
            <animate attributeName="r" values="4;6.5;4" dur="2.4s" repeatCount="indefinite" />
          )}
        </circle>
      </svg>
    );
  }

  if (kind === "phone") {
    return (
      <svg viewBox="0 0 260 96" className="h-full w-full" aria-hidden>
        <rect x="104" y="6" width="52" height="84" rx="10" fill="#fffdf9" stroke="#cfc8b8" strokeWidth="2" />
        {[22, 36, 50, 64].map((y, i) => (
          <rect key={y} x="113" y={y} width={i % 2 ? 22 : 34} height="6" rx="3" fill="#d8d1c2" />
        ))}
        <rect x="108" y="18" width="44" height="2.5" rx="1" fill="#0e7a4f">
          {animate && (
            <animate attributeName="y" values="18;76;18" dur="2.5s" repeatCount="indefinite" />
          )}
        </rect>
      </svg>
    );
  }

  if (kind === "network") {
    const n = [
      [44, 24],
      [104, 64],
      [142, 20],
      [202, 56],
      [132, 82],
      [68, 76],
    ];
    const e = [
      [0, 1],
      [1, 2],
      [2, 3],
      [1, 4],
      [4, 5],
      [5, 0],
      [1, 3],
    ];
    return (
      <svg viewBox="0 0 260 96" className="h-full w-full" aria-hidden>
        {e.map(([a, b], i) => (
          <line
            key={i}
            x1={n[a][0]}
            y1={n[a][1]}
            x2={n[b][0]}
            y2={n[b][1]}
            stroke="#d4cdbd"
            strokeWidth="1.6"
          />
        ))}
        {n.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="5" fill={i === 1 ? "#f2c14e" : "#0e7a4f"}>
            {animate && (
              <animate
                attributeName="r"
                values="4;6.5;4"
                dur="2.3s"
                begin={`${i * 0.3}s`}
                repeatCount="indefinite"
              />
            )}
          </circle>
        ))}
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 260 96" className="h-full w-full" aria-hidden>
      <path d="M10 48 Q 55 16, 100 48 T 190 48 T 250 48" fill="none" stroke="#d5cfc0" strokeWidth="2" />
      <path
        d="M10 48 Q 55 16, 100 48 T 190 48 T 250 48"
        fill="none"
        stroke="#0e7a4f"
        strokeWidth="3"
        strokeDasharray="8 14"
        strokeLinecap="round"
      >
        {animate && (
          <animate
            attributeName="stroke-dashoffset"
            from="0"
            to="-44"
            dur="1.2s"
            repeatCount="indefinite"
          />
        )}
      </path>
    </svg>
  );
}
