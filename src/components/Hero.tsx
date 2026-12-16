"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { animate, stagger, svg } from "animejs";
import { Badge } from "@astryxdesign/core/Badge";
import { Button } from "@astryxdesign/core/Button";
import { ClickableCard } from "@astryxdesign/core/ClickableCard";
import dynamic from "next/dynamic";
import { profile, projects, stats, ticker } from "@/data/portfolio";
import Magnetic from "@/components/Magnetic";
import AnimeCounter from "@/components/AnimeCounter";
import HeroPrecisionLoader from "@/components/three/HeroPrecisionLoader";
import { motionStore } from "@/lib/motionStore";

const UnicornHeroField = dynamic(() => import("@/components/UnicornHeroField"), {
  ssr: false,
});

gsap.registerPlugin(ScrollTrigger);

const PALETTE = ["#0b3d2c", "#0e7a4f", "#234fb8", "#7e5700"];
const colorFor = (s: string) =>
  PALETTE[[...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7) % PALETTE.length];
const initials = (n: string) =>
  n
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0] || "")
    .join("")
    .toUpperCase();

const FORMATIONS = ["Blade", "Bars", "Aperture", "Lattice"] as const;

export default function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const blueprintRef = useRef<SVGSVGElement>(null);
  const reduced = useReducedMotion();
  const [formation, setFormation] = useState(0);

  const { scrollYProgress } = useScroll({
    target: rootRef,
    offset: ["start start", "end start"],
  });
  const gridY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const cardsY = useTransform(scrollYProgress, [0, 1], [0, -55]);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 120, damping: 20 });
  const smy = useSpring(my, { stiffness: 120, damping: 20 });

  useEffect(() => {
    if (reduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-line", {
        yPercent: 108,
        duration: 1.05,
        ease: "expo.out",
        stagger: 0.08,
      });
      gsap.from(".hero-fade", {
        y: 18,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.09,
        delay: 0.25,
      });
      gsap.to(".hero-headline", {
        yPercent: -10,
        ease: "none",
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, rootRef);

    let lineAnim: ReturnType<typeof animate> | null = null;
    if (blueprintRef.current) {
      const wires = svg.createDrawable(
        blueprintRef.current.querySelectorAll<SVGGeometryElement>(".hero-bp-path"),
        0,
        0
      );
      lineAnim = animate(wires, {
        draw: ["0 0", "0 1"],
        duration: 1250,
        delay: stagger(120, { start: 250 }),
        ease: "outExpo",
      });
    }

    return () => {
      ctx.revert();
      lineAnim?.revert();
    };
  }, [reduced]);

  const handlePointer = (e: React.PointerEvent<HTMLElement>) => {
    if (reduced) return;
    const nx = e.clientX / window.innerWidth - 0.5;
    const ny = e.clientY / window.innerHeight - 0.5;
    mx.set(nx);
    my.set(ny);
    motionStore.mouseX = nx * 2;
    motionStore.mouseY = ny * 2;
  };

  const selectFormation = (idx: number) => {
    setFormation(idx);
    motionStore.shapeIndex = idx;
  };

  const featured = projects.slice(0, 3);
  const cardOffsets = [
    { top: 10, right: 20, rot: 2.2, depth: 20 },
    { top: 152, left: 0, rot: -3, depth: 32 },
    { top: 292, right: 10, rot: 1.8, depth: 14 },
  ];

  const openProjectModal = (id: string) => {
    window.dispatchEvent(new CustomEvent("open-project", { detail: id }));
  };

  return (
    <header
      ref={rootRef}
      id="top"
      data-shape-index="0"
      onPointerMove={handlePointer}
      className="hero-bg relative isolate overflow-hidden pt-[calc(var(--nav-h)+42px)] text-[#f6f3ec]"
    >
      {/* Unicorn Studio WebGL atmospheric shader layer */}
      <UnicornHeroField className="-z-20" />

      {/* Three.js + React Three Fiber 3D precision voxel sculpture */}
      <HeroPrecisionLoader className="-z-10 opacity-95" />

      <motion.div
        aria-hidden
        style={{ y: reduced ? 0 : gridY }}
        className="hero-grid-lines pointer-events-none absolute inset-0 -z-10 opacity-15"
      />
      <div
        aria-hidden
        className="blob-a pointer-events-none absolute -right-28 -top-40 -z-10 h-[520px] w-[520px] rounded-full bg-[#1f9d68] opacity-40 blur-[68px]"
      />
      <div
        aria-hidden
        className="blob-b pointer-events-none absolute -bottom-36 left-[8%] -z-10 h-[380px] w-[380px] rounded-full bg-[#c99a2e] opacity-25 blur-[68px]"
      />

      <div className="mx-auto max-w-[1280px] px-4 sm:px-7">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.06fr_0.94fr]">
          <div>
            <div className="hero-fade inline-flex items-center gap-3">
              <Badge variant="teal" label={profile.badge} />
              {/* Anime.js SVG blueprint trace */}
              <svg
                ref={blueprintRef}
                width="68"
                height="20"
                viewBox="0 0 68 20"
                fill="none"
                aria-hidden
                className="hidden sm:block"
              >
                <path
                  className="hero-bp-path"
                  d="M 2 10 L 18 10 L 24 4 L 36 16 L 44 10 L 66 10"
                  stroke="#f2c14e"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle
                  className="hero-bp-path"
                  cx="63"
                  cy="10"
                  r="2.5"
                  stroke="#7ee2b0"
                  strokeWidth="1.5"
                />
              </svg>
            </div>

            <h1
              data-skew
              className="hero-headline my-5 font-display text-[clamp(40px,6.3vw,88px)] font-semibold leading-[0.96] tracking-[-0.028em] text-[#f6f3ec]"
            >
              {profile.heroLines.map((line, i) => (
                <span key={line} className="block overflow-hidden pb-[0.08em]">
                  <span
                    className={`hero-line inline-block ${
                      i === profile.heroLines.length - 1 ? "italic font-medium text-[#f2c14e]" : ""
                    }`}
                  >
                    {line}
                  </span>
                </span>
              ))}
            </h1>

            <p className="hero-fade mb-7 max-w-[540px] text-[16.5px] leading-relaxed text-[#f6f3ec]/88 sm:text-[18px]">
              {profile.heroLede}
            </p>

            <div className="hero-fade flex flex-wrap items-center gap-3">
              <Magnetic>
                <div data-cursor="explore">
                  <Button
                    href="#work"
                    variant="primary"
                    size="lg"
                    label="Explore Selected Work"
                  />
                </div>
              </Magnetic>
              <Magnetic>
                <div data-cursor="open">
                  <Button
                    href="#contact"
                    variant="secondary"
                    size="lg"
                    label="Get in Touch"
                  />
                </div>
              </Magnetic>
            </div>

            {/* Live Three.js formation controller */}
            <div className="hero-fade mt-6 flex flex-wrap items-center gap-2">
              <span className="mr-1 text-[12px] font-semibold text-[#f6f3ec]/70">
                3D Core
              </span>
              {FORMATIONS.map((name, idx) => (
                <Button
                  key={name}
                  size="sm"
                  variant={formation === idx ? "primary" : "ghost"}
                  label={name}
                  onClick={() => selectFormation(idx)}
                />
              ))}
            </div>
          </div>

          {/* Interactive floating Astryx ClickableCards over Three.js stage */}
          <motion.div
            style={{ y: reduced ? 0 : cardsY }}
            className="relative hidden h-[440px] lg:block"
            aria-label="Featured system shortcuts"
          >
            {featured.map((p, idx) => (
              <FloatingHeroCard
                key={p.id}
                project={p}
                cfg={cardOffsets[idx]}
                smx={smx}
                smy={smy}
                onOpen={() => openProjectModal(p.id)}
              />
            ))}
          </motion.div>
        </div>

        {/* Metrics strip powered by Anime.js counters */}
        <div className="hero-fade mt-12 grid grid-cols-2 gap-[1px] overflow-hidden rounded-[18px] border border-white/15 bg-white/15 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-[#092d21]/78 px-5 py-4 backdrop-blur-md">
              <AnimeCounter value={s.value} />
              <span className="mt-1.5 block text-[12.5px] text-[#f6f3ec]/80">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Infinite stack ticker */}
      <div
        className="ticker-wrap ticker-mask mt-12 overflow-hidden border-t border-white/15 bg-black/20 backdrop-blur-sm"
        aria-label="Core engineering stack"
      >
        <div className="ticker-track">
          {[...ticker, ...ticker].map((t, i) => (
            <span
              key={`${t.name}-${i}`}
              className="inline-flex items-center gap-2.5 whitespace-nowrap border-r border-white/10 px-6 py-3.5 text-[13.5px]"
            >
              <b className="font-semibold text-[#f6f3ec]">{t.name}</b>
              <span className="text-[12px] font-semibold text-[#7ee2b0]">{t.tag}</span>
            </span>
          ))}
        </div>
      </div>
    </header>
  );
}

function FloatingHeroCard({
  project,
  cfg,
  smx,
  smy,
  onOpen,
}: {
  project: (typeof projects)[number];
  cfg: { top: number; left?: number; right?: number; rot: number; depth: number };
  smx: ReturnType<typeof useSpring>;
  smy: ReturnType<typeof useSpring>;
  onOpen: () => void;
}) {
  const reduced = useReducedMotion();
  const x = useTransform(smx, (v) => (reduced ? 0 : v * cfg.depth));
  const y = useTransform(smy, (v) => (reduced ? 0 : v * cfg.depth));

  return (
    <motion.div
      data-cursor="inspect"
      style={{
        position: "absolute",
        top: cfg.top,
        left: cfg.left,
        right: cfg.right,
        rotate: cfg.rot,
        x,
        y,
        width: 300,
      }}
      whileHover={{ scale: 1.03, y: -4 }}
      transition={{ type: "spring", stiffness: 280, damping: 22 }}
    >
      <ClickableCard
        label={`Open ${project.name} case study`}
        onClick={onOpen}
        elevation="high"
        padding={4}
        width={300}
      >
        <div className="flex items-center gap-3">
          <span
            className="grid h-8 w-8 shrink-0 place-items-center rounded-[9px] font-display text-[12px] font-semibold text-[#f6f3ec]"
            style={{ backgroundColor: colorFor(project.name) }}
          >
            {initials(project.name)}
          </span>
          <div>
            <div className="text-[15px] font-semibold leading-tight text-[var(--color-text-primary)]">
              {project.name}
            </div>
            <div className="text-[12px] text-[var(--color-text-secondary)]">
              {project.categoryLabel} · {project.year}
            </div>
          </div>
        </div>
        <p className="my-2.5 text-[13px] leading-snug text-[var(--color-text-secondary)]">
          {project.tagline}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {project.stack.slice(0, 3).map((tag) => (
            <Badge key={tag} variant="neutral" label={tag} />
          ))}
        </div>
      </ClickableCard>
    </motion.div>
  );
}
