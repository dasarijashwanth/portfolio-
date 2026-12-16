export default function RollText({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  return (
    <span className={`roll ${className}`} aria-label={text}>
      {[...text].map((c, i) => {
        const ch = c === " " ? "\u00A0" : c;
        return (
          <span
            key={i}
            aria-hidden
            data-c={ch}
            style={{ transitionDelay: `${Math.min(i * 16, 220)}ms` }}
          >
            {ch}
          </span>
        );
      })}
    </span>
  );
}
