export default function BrandMark({
  accent = "#FF4518",
  size = 30,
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
      <rect width="40" height="40" rx="10" fill="#121212" />
      <rect x="1.5" y="1.5" width="37" height="37" rx="8.5" fill="none" stroke="#ECEBE6" strokeOpacity="0.2" />
      <circle cx="31" cy="9" r="3.5" fill={accent} />
      <text
        x="18"
        y="25.5"
        textAnchor="middle"
        fill="#ECEBE6"
        fontSize="14.5"
        fontWeight="800"
        fontFamily="system-ui, -apple-system, sans-serif"
        letterSpacing="-0.8"
      >
        DJ
      </text>
    </svg>
  );
}
