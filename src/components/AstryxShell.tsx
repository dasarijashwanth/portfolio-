"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { Theme } from "@astryxdesign/core/theme";
import { LayerProvider } from "@astryxdesign/core/Layer";
import { themes, defaultThemeSlug } from "@/astryx-themes";
import Navbar from "@/components/Navbar";

type ColorMode = "light" | "dark";
const ModeContext = createContext<{ mode: ColorMode; toggleMode: () => void }>({
  mode: "light",
  toggleMode: () => {},
});

export const useColorMode = () => useContext(ModeContext);

export default function AstryxShell({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<ColorMode>("light");

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let cancelled = false;
    let lenisInstance: { raf: (t: number) => void; scrollTo: (t: number | HTMLElement, opts?: { offset?: number; duration?: number }) => void; destroy: () => void } | null = null;
    let rafId = 0;

    const onAnchorClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>("a[href^='#']");
      if (!anchor || !lenisInstance) return;
      const href = anchor.getAttribute("href");
      if (!href || href.length < 2) return;
      e.preventDefault();
      if (href === "#top") {
        lenisInstance.scrollTo(0, { duration: 0.85 });
        return;
      }
      const target = document.querySelector(href);
      if (target) {
        lenisInstance.scrollTo(target as HTMLElement, { offset: -74, duration: 0.85 });
      }
    };

    const timer = window.setTimeout(() => {
      import("lenis").then(({ default: Lenis }) => {
        if (cancelled) return;
        const lenis = new Lenis({
          lerp: 0.1,
          wheelMultiplier: 0.95,
          anchors: true,
        });
        lenisInstance = lenis;
        const raf = (time: number) => {
          lenis.raf(time);
          rafId = requestAnimationFrame(raf);
        };
        rafId = requestAnimationFrame(raf);
      });
    }, 300);

    document.addEventListener("click", onAnchorClick);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      document.removeEventListener("click", onAnchorClick);
      if (rafId) cancelAnimationFrame(rafId);
      lenisInstance?.destroy();
    };
  }, []);

  const toggleMode = () => setMode((m) => (m === "light" ? "dark" : "light"));

  return (
    <ModeContext.Provider value={{ mode, toggleMode }}>
      <Theme theme={themes[defaultThemeSlug]} mode={mode}>
        <LayerProvider inset={{ blockStart: 68, blockEnd: 64 }}>
          <Navbar />
          <main>{children}</main>
        </LayerProvider>
      </Theme>
    </ModeContext.Provider>
  );
}
