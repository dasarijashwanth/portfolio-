"use client";
import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useReducedMotion } from "framer-motion";

const HeroPrecisionScene = dynamic(() => import("./HeroPrecisionScene"), {
  ssr: false,
});

export default function HeroPrecisionLoader({ className = "" }: { className?: string }) {
  const reduced = useReducedMotion();
  const hostRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    if (reduced) return;
    let cancelled = false;
    const timer = window.setTimeout(() => {
      if (!cancelled) setReady(true);
    }, 180);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [reduced]);

  useEffect(() => {
    if (!ready || !hostRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(hostRef.current);
    return () => observer.disconnect();
  }, [ready]);

  if (!ready || reduced) return null;

  return (
    <div
      ref={hostRef}
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <HeroPrecisionScene active={inView} />
    </div>
  );
}
