export default function Roll({ text }: { text: string }) {
  return (
    <span className="roll-wrap" aria-label={text}>
      {[...text].map((char, i) => {
        const ch = char === " " ? "\u00A0" : char;
        return (
          <span
            key={i}
            aria-hidden
            data-c={ch}
            style={{ transitionDelay: `${Math.min(i, 12) * 16}ms` }}
          >
            {ch}
          </span>
        );
      })}
    </span>
  );
}
