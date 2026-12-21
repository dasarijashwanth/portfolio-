"use client";
import type { ProjectArtKind } from "@/data/portfolio";

export default function ProjectArtwork({
  kind,
  accent = "#D9486C",
}: {
  kind: ProjectArtKind;
  accent?: string;
}) {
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
            rx="5"
            fill={i === 5 ? accent : "currentColor"}
            opacity={i === 5 ? 0.95 : 0.22 + i * 0.08}
          />
        ))}
      </svg>
    );
  }

  if (kind === "radar") {
    return (
      <svg viewBox="0 0 260 96" className="h-full w-full" aria-hidden>
        <g transform="translate(130 48)">
          {[14, 26, 39].map((r, i) => (
            <circle
              key={r}
              r={r}
              fill="none"
              stroke="currentColor"
              strokeOpacity={0.18 + i * 0.1}
              strokeWidth={i === 2 ? "1.6" : "1"}
            />
          ))}
          <path d="M0 0 L39 0 A39 39 0 0 0 27 -27 Z" fill={accent} opacity="0.28" />
          <circle cx="0" cy="0" r="6" fill="none" stroke={accent} strokeWidth="1.5" />
          {[
            [20, -14],
            [-26, 9],
            [7, 29],
            [-12, -24],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="3.2" fill={i === 0 ? accent : "currentColor"} opacity={i === 0 ? 1 : 0.65} />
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
          stroke={accent}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <path
          d="M12 74 C 48 68, 72 42, 108 48 S 164 16, 204 28 S 234 18, 248 12 L248 90 L12 90 Z"
          fill={accent}
          opacity="0.14"
        />
        <circle cx="204" cy="28" r="5" fill="#F5F5F7" stroke={accent} strokeWidth="2.2" />
      </svg>
    );
  }

  if (kind === "phone") {
    return (
      <svg viewBox="0 0 260 96" className="h-full w-full" aria-hidden>
        <rect x="104" y="6" width="52" height="84" rx="12" fill="none" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.8" />
        <rect x="122" y="11" width="16" height="4" rx="2" fill="currentColor" opacity="0.55" />
        {[24, 38, 52, 66].map((y, i) => (
          <rect key={y} x="113" y={y} width={i % 2 ? 22 : 34} height="5.5" rx="2.75" fill="currentColor" opacity="0.22" />
        ))}
        <rect x="108" y="31" width="44" height="2.2" rx="1" fill={accent} />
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
            stroke="currentColor"
            strokeOpacity="0.24"
            strokeWidth="1.5"
          />
        ))}
        {n.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i === 1 ? "6" : "4.5"} fill={i === 1 ? accent : "currentColor"} opacity={i === 1 ? 1 : 0.65} />
        ))}
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 260 96" className="h-full w-full" aria-hidden>
      <path d="M10 48 Q 55 16, 100 48 T 190 48 T 250 48" fill="none" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1.8" />
      <path
        d="M10 48 Q 55 16, 100 48 T 190 48 T 250 48"
        fill="none"
        stroke={accent}
        strokeWidth="2.8"
        strokeDasharray="8 14"
        strokeLinecap="round"
      />
    </svg>
  );
}
