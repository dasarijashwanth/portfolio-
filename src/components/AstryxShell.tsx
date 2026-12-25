"use client";
import { useEffect, useState } from "react";
import { Theme } from "@astryxdesign/core/theme";
import { LayerProvider } from "@astryxdesign/core/Layer";
import { themes, defaultThemeSlug } from "@/astryx-themes";
import Navbar from "@/components/Navbar";

export default function AstryxShell({ children }: { children: React.ReactNode }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let cancelled = false;
    let cleanupLenis: (() => void) | null = null;

    const timer = window.setTimeout(async () => {
      const { default: Lenis } = await import("lenis");
      if (cancelled) return;

      const lenis = new Lenis({
        lerp: 0.09,
        wheelMultiplier: 0.92,
      });

      let raf = 0;
      const loop = (time: number) => {
        lenis.raf(time);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);

      const onAnchorClick = (e: MouseEvent) => {
        const anchor = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>("a[href^='#']");
        if (!anchor) return;
        const href = anchor.getAttribute("href");
        if (!href || href.length < 2) return;
        e.preventDefault();
        if (href === "#hero") {
          lenis.scrollTo(0, { duration: 0.9 });
          return;
        }
        const target = document.querySelector(href);
        if (target) lenis.scrollTo(target as HTMLElement, { offset: -76, duration: 0.9 });
      };

      document.addEventListener("click", onAnchorClick);

      cleanupLenis = () => {
        cancelAnimationFrame(raf);
        document.removeEventListener("click", onAnchorClick);
        lenis.destroy();
      };
    }, 80);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      cleanupLenis?.();
    };
  }, []);

  return (
    <Theme theme={themes[defaultThemeSlug]} mode="light">
      <LayerProvider inset={{ blockStart: 64, blockEnd: 64 }}>
        {/* Hairline cobalt scroll progress bar */}
        <div
          aria-hidden
          className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-[#142E96]"
          style={{ transform: `scaleX(${progress})` }}
        />
        <Navbar />
        <main>{children}</main>
      </LayerProvider>
    </Theme>
  );
}
