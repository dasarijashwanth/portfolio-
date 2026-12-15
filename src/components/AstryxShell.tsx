"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { Theme } from "@astryxdesign/core/theme";
import { LayerProvider } from "@astryxdesign/core/Layer";
import { MotionConfig, motion, useScroll, useSpring } from "framer-motion";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { themes, defaultThemeSlug } from "@/astryx-themes";
import Navbar from "@/components/Navbar";

gsap.registerPlugin(ScrollTrigger);

type ColorMode = "light" | "dark";
const ModeContext = createContext<{ mode: ColorMode; toggleMode: () => void }>({
  mode: "light",
  toggleMode: () => {},
});

export const useColorMode = () => useContext(ModeContext);

export default function AstryxShell({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<ColorMode>("light");
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const lenis = new Lenis({
      lerp: 0.09,
      wheelMultiplier: 0.95,
      anchors: true,
    });

    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  const toggleMode = () => setMode((m) => (m === "light" ? "dark" : "light"));

  return (
    <ModeContext.Provider value={{ mode, toggleMode }}>
      <Theme theme={themes[defaultThemeSlug]} mode={mode}>
        <LayerProvider inset={{ blockStart: 66, blockEnd: 64 }}>
          <MotionConfig reducedMotion="user">
            <motion.div
              aria-hidden
              style={{ scaleX }}
              className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-[#7ee2b0] to-[#f2c14e]"
            />
            <Navbar />
            <main>{children}</main>
          </MotionConfig>
        </LayerProvider>
      </Theme>
    </ModeContext.Provider>
  );
}
