export default function BrandMark({
  accent = "#D9486C",
  size = 32,
}: {
  accent?: string;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      aria-hidden
      className="shrink-0"
    >
      <defs>
        <linearGradient id="djBezel" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2A2A32" />
          <stop offset="100%" stopColor="#09090C" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill="url(#djBezel)" />
      <rect
        x="1"
        y="1"
        width="38"
        height="38"
        rx="10"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.18"
      />
      <circle cx="20" cy="20" r="12" fill="none" stroke={accent} strokeWidth="1.6" strokeOpacity="0.85" />
      <circle cx="20" cy="20" r="8" fill="none" stroke="#F5F5F7" strokeOpacity="0.28" strokeDasharray="3 3" />
      <text
        x="20"
        y="24"
        textAnchor="middle"
        fill="#F5F5F7"
        fontSize="12.5"
        fontWeight="700"
        fontFamily="system-ui, -apple-system, sans-serif"
        letterSpacing="-0.5"
      >
        DJ
      </text>
    </svg>
  );
}
