import type Lenis from "lenis";

export const SECTION_SHAPES = ["blade", "bars", "lens", "flow", "network"] as const;
export type SectionShape = (typeof SECTION_SHAPES)[number];

/**
 * Shared mutable store read directly inside Three.js useFrame and Lenis/GSAP callbacks
 * so 60fps animation loops never trigger React re-renders.
 */
export const motionStore = {
  scrollY: 0,
  progress: 0,
  velocity: 0,
  mouseX: 0,
  mouseY: 0,
  shapeIndex: 0,
  reducedMotion: false,
  lenis: null as Lenis | null,
};

export function scrollToTarget(href: string) {
  if (typeof window === "undefined") return;
  if (href === "#top") {
    if (motionStore.lenis && !motionStore.reducedMotion) {
      motionStore.lenis.scrollTo(0, { duration: 1.15 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    return;
  }
  const el = document.querySelector(href);
  if (!el) return;
  if (motionStore.lenis && !motionStore.reducedMotion) {
    motionStore.lenis.scrollTo(el as HTMLElement, { offset: -72, duration: 1.15 });
  } else {
    el.scrollIntoView({ behavior: "smooth" });
  }
}
