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
      <rect width="40" height="40" rx="11" fill="#141418" />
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
