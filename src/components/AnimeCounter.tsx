"use client";
import { useEffect, useRef } from "react";
import { animate } from "animejs";
import { useReducedMotion } from "framer-motion";

export default function AnimeCounter({ value }: { value: string }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;

    const match = value.match(/^(\d+)(.*)$/);
    if (!match) return;

    const target = Number(match[1]);
    const suffix = match[2] ?? "";
    const state = { n: 0 };

    const anim = animate(state, {
      n: target,
      duration: 1400,
      delay: 350,
      ease: "outExpo",
      onUpdate: () => {
        if (ref.current) {
          ref.current.textContent = `${Math.round(state.n)}${suffix}`;
        }
      },
    });

    return () => {
      anim.revert();
    };
  }, [value, reduced]);

  return (
    <b
      ref={ref}
      className="block font-display text-[30px] font-semibold leading-none tabular-nums text-[#f6f3ec] sm:text-[36px]"
    >
      {value}
    </b>
  );
}
