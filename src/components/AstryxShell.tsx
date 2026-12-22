"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { Theme } from "@astryxdesign/core/theme";
import { LayerProvider } from "@astryxdesign/core/Layer";
import { themes, defaultThemeSlug } from "@/astryx-themes";
import { FinishProvider, useProFinish } from "@/lib/finishContext";
import Navbar from "@/components/Navbar";
import Cursor from "@/components/Cursor";

type ColorMode = "light" | "dark";
const ModeContext = createContext<{ mode: ColorMode; toggleMode: () => void }>({
  mode: "dark",
  toggleMode: () => {},
});

export const useColorMode = () => useContext(ModeContext);

function ShellInner({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<ColorMode>("light");
  const { tokens } = useProFinish();

  useEffect(() => {
    document.documentElement.style.setProperty("--accent-live", tokens.swatch);
  }, [tokens.swatch]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let cancelled = false;
    let cleanupLenis: (() => void) | null = null;

    const init = async () => {
      const [{ default: Lenis }, { default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("lenis"),
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;

      gsap.registerPlugin(ScrollTrigger);

      const lenis = new Lenis({
        lerp: 0.085,
        wheelMultiplier: 0.92,
        anchors: true,
      });

      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      const onAnchorClick = (e: MouseEvent) => {
        const anchor = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>("a[href^='#']");
        if (!anchor) return;
        const href = anchor.getAttribute("href");
        if (!href || href.length < 2) return;
        e.preventDefault();
        if (href === "#top") {
          lenis.scrollTo(0, { duration: 1.0 });
          return;
        }
        const target = document.querySelector(href);
        if (target) {
          lenis.scrollTo(target as HTMLElement, { offset: -76, duration: 1.0 });
        }
      };

      document.addEventListener("click", onAnchorClick);
      const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 450);
      document.fonts?.ready.then(() => ScrollTrigger.refresh());

      cleanupLenis = () => {
        window.clearTimeout(refreshTimer);
        document.removeEventListener("click", onAnchorClick);
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    };

    const timer = window.setTimeout(init, 20);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      cleanupLenis?.();
    };
  }, []);

  const toggleMode = () => setMode((m) => (m === "light" ? "dark" : "light"));

  return (
    <ModeContext.Provider value={{ mode, toggleMode }}>
      <Theme theme={themes[defaultThemeSlug]} mode={mode}>
        <LayerProvider inset={{ blockStart: 64, blockEnd: 64 }}>
          <Navbar />
          <main>{children}</main>
          <Cursor />
        </LayerProvider>
      </Theme>
    </ModeContext.Provider>
  );
}

export default function AstryxShell({ children }: { children: React.ReactNode }) {
  return (
    <FinishProvider>
      <ShellInner>{children}</ShellInner>
    </FinishProvider>
  );
}
