"use client";
import { useEffect, useRef, useState } from "react";
import UnicornScene from "unicornstudio-react/next";
import { useReducedMotion } from "framer-motion";

export default function UnicornHeroField({ className = "" }: { className?: string }) {
  const reduced = useReducedMotion();
  const hostRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [inView, setInView] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (reduced) return;
    let cancelled = false;
    const timer = window.setTimeout(() => {
      if (!cancelled) setReady(true);
    }, 360);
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

  if (!ready || reduced || failed) return null;

  return (
    <div
      ref={hostRef}
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <UnicornScene
        jsonFilePath="/scenes/unicorn-forest.json"
        width="100%"
        height="100%"
        scale={0.35}
        dpi={1}
        fps={24}
        paused={!inView}
        lazyLoad={false}
        production
        altText="Interactive WebGL emerald and gold fluid shader"
        className="h-full w-full opacity-90 mix-blend-screen"
        onError={() => setFailed(true)}
      />
    </div>
  );
}
