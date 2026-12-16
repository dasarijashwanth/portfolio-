"use client";
import type { ProjectArtKind } from "@/data/portfolio";

export default function ProjectArtwork({ kind }: { kind: ProjectArtKind }) {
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
            fill={i === 5 ? "#f59e0b" : "#2563eb"}
            opacity={0.34 + i * 0.08}
          />
        ))}
      </svg>
    );
  }

  if (kind === "radar") {
    return (
      <svg viewBox="0 0 260 96" className="h-full w-full" aria-hidden>
        <g transform="translate(130 48)">
          {[14, 27, 40].map((r) => (
            <circle key={r} r={r} fill="none" stroke="#cbd5e1" strokeOpacity="0.65" />
          ))}
          <path d="M0 0 L40 0 A40 40 0 0 0 28 -28 Z" fill="#2563eb" opacity="0.28" />
          {[
            [20, -14],
            [-26, 9],
            [7, 29],
            [-12, -24],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="3.5" fill={i === 0 ? "#f59e0b" : "#2563eb"} />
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
          stroke="#2563eb"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M12 74 C 48 68, 72 42, 108 48 S 164 16, 204 28 S 234 18, 248 12 L248 90 L12 90 Z"
          fill="#2563eb"
          opacity="0.1"
        />
        <circle cx="204" cy="28" r="5" fill="#f59e0b" stroke="#0f172a" strokeWidth="2" />
      </svg>
    );
  }

  if (kind === "phone") {
    return (
      <svg viewBox="0 0 260 96" className="h-full w-full" aria-hidden>
        <rect x="104" y="6" width="52" height="84" rx="10" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
        {[22, 36, 50, 64].map((y, i) => (
          <rect key={y} x="113" y={y} width={i % 2 ? 22 : 34} height="6" rx="3" fill="#cbd5e1" />
        ))}
        <rect x="108" y="29" width="44" height="2.5" rx="1" fill="#2563eb" />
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
            stroke="#cbd5e1"
            strokeWidth="1.6"
          />
        ))}
        {n.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="5" fill={i === 1 ? "#f59e0b" : "#2563eb"} />
        ))}
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 260 96" className="h-full w-full" aria-hidden>
      <path d="M10 48 Q 55 16, 100 48 T 190 48 T 250 48" fill="none" stroke="#cbd5e1" strokeWidth="2" />
      <path
        d="M10 48 Q 55 16, 100 48 T 190 48 T 250 48"
        fill="none"
        stroke="#2563eb"
        strokeWidth="3"
        strokeDasharray="8 14"
        strokeLinecap="round"
      />
    </svg>
  );
}
