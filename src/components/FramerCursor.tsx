"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { motionStore } from "@/lib/motionStore";

const LABELS: Record<string, string> = {
  inspect: "Inspect",
  open: "Open",
  copy: "Copy",
  explore: "Explore",
  drag: "Tilt",
};

export default function FramerCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setEnabled(fine && !reduced);
  }, []);

  useEffect(() => {
    if (!enabled || !dot.current || !ring.current) return;
    document.documentElement.classList.add("has-cursor");

    const dx = gsap.quickTo(dot.current, "x", { duration: 0.09, ease: "power2.out" });
    const dy = gsap.quickTo(dot.current, "y", { duration: 0.09, ease: "power2.out" });
    const rx = gsap.quickTo(ring.current, "x", { duration: 0.42, ease: "power3.out" });
    const ry = gsap.quickTo(ring.current, "y", { duration: 0.42, ease: "power3.out" });

    const onMove = (e: PointerEvent) => {
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
      motionStore.mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      motionStore.mouseY = (e.clientY / window.innerHeight) * 2 - 1;
    };

    const onOver = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const tagged = target.closest<HTMLElement>("[data-cursor]");
      const mode = tagged?.dataset.cursor?.toLowerCase() ?? "";
      const interactive = !!target.closest("a, button, input, textarea, [role='tab'], [role='button']");

      if (label.current) {
        label.current.textContent = LABELS[mode] ?? "";
      }

      gsap.to(ring.current, {
        scale: mode ? 2.6 : interactive ? 1.55 : 1,
        duration: 0.38,
        ease: "power3.out",
      });
      gsap.to(dot.current, {
        scale: mode || interactive ? 0 : 1,
        duration: 0.24,
      });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });

    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={ring}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[95] -ml-4 -mt-4 flex h-8 w-8 items-center justify-center rounded-full border border-white/85 mix-blend-difference"
      >
        <span
          ref={label}
          className="text-[4.5px] font-bold uppercase tracking-[0.06em] text-white"
        />
      </div>
      <div
        ref={dot}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[95] -ml-1 -mt-1 h-2 w-2 rounded-full bg-white mix-blend-difference"
      />
    </>
  );
}
