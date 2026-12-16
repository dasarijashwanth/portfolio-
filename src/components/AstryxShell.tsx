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
import FramerCursor from "@/components/FramerCursor";
import { motionStore, scrollToTarget } from "@/lib/motionStore";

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
    motionStore.reducedMotion = reduced;
    if (reduced) return;

    const lenis = new Lenis({
      lerp: 0.085,
      wheelMultiplier: 0.92,
      anchors: true,
    });
    motionStore.lenis = lenis;

    const skewFns = gsap.utils
      .toArray<HTMLElement>("[data-skew]")
      .map((el) => gsap.quickTo(el, "skewY", { duration: 0.5, ease: "power3.out" }));

    lenis.on("scroll", (l: Lenis) => {
      ScrollTrigger.update();
      motionStore.scrollY = l.scroll;
      motionStore.progress = l.progress;
      motionStore.velocity = l.velocity;
      const skew = gsap.utils.clamp(-2.8, 2.8, l.velocity * 0.09);
      skewFns.forEach((fn) => fn(skew));
    });

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const shapeTriggers = gsap.utils
      .toArray<HTMLElement>("[data-shape-index]")
      .map((el) =>
        ScrollTrigger.create({
          trigger: el,
          start: "top 60%",
          end: "bottom 40%",
          onToggle: (self) => {
            if (self.isActive) {
              const idx = Number(el.dataset.shapeIndex ?? "0");
              if (Number.isFinite(idx)) motionStore.shapeIndex = idx;
            }
          },
        })
      );

    const onAnchorClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>("a[href^='#']");
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || href.length < 2) return;
      e.preventDefault();
      scrollToTarget(href);
    };

    document.addEventListener("click", onAnchorClick);
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => {
      document.removeEventListener("click", onAnchorClick);
      shapeTriggers.forEach((t) => t.kill());
      gsap.ticker.remove(tick);
      lenis.destroy();
      motionStore.lenis = null;
    };
  }, []);

  const toggleMode = () => setMode((m) => (m === "light" ? "dark" : "light"));

  return (
    <ModeContext.Provider value={{ mode, toggleMode }}>
      <Theme theme={themes[defaultThemeSlug]} mode={mode}>
        <LayerProvider inset={{ blockStart: 66, blockEnd: 64 }}>
          <MotionConfig reducedMotion="user">
            <FramerCursor />
            <motion.div
              aria-hidden
              style={{ scaleX }}
              className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-[#7ee2b0] via-[#f2c14e] to-[#7ee2b0]"
            />
            <Navbar />
            <main>{children}</main>
          </MotionConfig>
        </LayerProvider>
      </Theme>
    </ModeContext.Provider>
  );
}
