"use client";
import { useEffect, useRef, useState } from "react";

const LABELS: Record<string, string> = {
  view: "VIEW",
  copy: "COPY",
  switch: "FLIP",
};

export default function Cursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setEnabled(fine && !reduced);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    let cleanup: (() => void) | null = null;
    let cancelled = false;

    import("gsap").then(({ default: gsap }) => {
      if (cancelled || !ringRef.current || !dotRef.current) return;
      document.documentElement.classList.add("has-cursor");

      const rx = gsap.quickTo(ringRef.current, "x", { duration: 0.35, ease: "power3.out" });
      const ry = gsap.quickTo(ringRef.current, "y", { duration: 0.35, ease: "power3.out" });
      const dx = gsap.quickTo(dotRef.current, "x", { duration: 0.08, ease: "power2.out" });
      const dy = gsap.quickTo(dotRef.current, "y", { duration: 0.08, ease: "power2.out" });

      const onMove = (e: PointerEvent) => {
        rx(e.clientX);
        ry(e.clientY);
        dx(e.clientX);
        dy(e.clientY);
      };

      const onOver = (e: PointerEvent) => {
        const target = e.target as HTMLElement | null;
        if (!target) return;
        const tagged = target.closest<HTMLElement>("[data-cursor]");
        const mode = tagged?.dataset.cursor ?? "";
        const interactive = Boolean(target.closest("a, button, [role='button'], [role='switch'], [role='tab']"));

        if (labelRef.current) labelRef.current.textContent = LABELS[mode] ?? "";
        gsap.to(ringRef.current, {
          scale: mode ? 2.3 : interactive ? 1.55 : 1,
          duration: 0.28,
          ease: "power3.out",
        });
        gsap.to(dotRef.current, {
          scale: mode || interactive ? 0 : 1,
          duration: 0.2,
        });
      };

      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("pointerover", onOver, { passive: true });

      cleanup = () => {
        document.documentElement.classList.remove("has-cursor");
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerover", onOver);
      };
    });

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[95] -ml-5 -mt-5 flex h-10 w-10 items-center justify-center rounded-full border border-white mix-blend-difference"
      >
        <span ref={labelRef} className="font-mono-label text-[7px] font-bold tracking-widest text-white" />
      </div>
      <div
        ref={dotRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[95] -ml-1 -mt-1 h-2 w-2 rounded-full bg-white mix-blend-difference"
      />
    </>
  );
}
