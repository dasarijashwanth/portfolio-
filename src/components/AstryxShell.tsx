"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { Theme } from "@astryxdesign/core/theme";
import { LayerProvider } from "@astryxdesign/core/Layer";
import { MotionConfig } from "framer-motion";
import Lenis from "lenis";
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

    const lenis = new Lenis({
      lerp: 0.1,
      wheelMultiplier: 0.95,
      anchors: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const onAnchorClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>("a[href^='#']");
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || href.length < 2) return;
      e.preventDefault();
      if (href === "#top") {
        lenis.scrollTo(0, { duration: 0.9 });
        return;
      }
      const target = document.querySelector(href);
      if (target) {
        lenis.scrollTo(target as HTMLElement, { offset: -74, duration: 0.9 });
      }
    };

    document.addEventListener("click", onAnchorClick);

    return () => {
      document.removeEventListener("click", onAnchorClick);
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  const toggleMode = () => setMode((m) => (m === "light" ? "dark" : "light"));

  return (
    <ModeContext.Provider value={{ mode, toggleMode }}>
      <Theme theme={themes[defaultThemeSlug]} mode={mode}>
        <LayerProvider inset={{ blockStart: 68, blockEnd: 64 }}>
          <MotionConfig reducedMotion="user">
            <Navbar />
            <main>{children}</main>
          </MotionConfig>
        </LayerProvider>
      </Theme>
    </ModeContext.Provider>
  );
}
