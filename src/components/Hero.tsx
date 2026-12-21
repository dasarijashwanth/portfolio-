"use client";
import { useEffect, useRef } from "react";
import { Badge } from "@astryxdesign/core/Badge";
import { Button } from "@astryxdesign/core/Button";
import { ClickableCard } from "@astryxdesign/core/ClickableCard";
import { profile, projects, stats } from "@/data/portfolio";
import { FINISHES, useProFinish, type ProFinish } from "@/lib/finishContext";
import { useColorMode } from "@/components/AstryxShell";

const FINISH_LIST: ProFinish[] = ["burgundy", "glacier", "silver", "obsidian"];

export default function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const plateauRef = useRef<HTMLDivElement>(null);
  const irisRef = useRef<SVGGElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);

  const { finish, setFinish, tokens } = useProFinish();
  const { mode } = useColorMode();
  const isLight = mode === "light";

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !rootRef.current) return;

    let revert: (() => void) | null = null;
    let cancelled = false;

    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ default: gsap }, { ScrollTrigger }]) => {
      if (cancelled || !rootRef.current) return;
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        if (headlineRef.current) {
          gsap.to(headlineRef.current, {
            y: -36,
            opacity: 0.35,
            scale: 0.96,
            ease: "none",
            scrollTrigger: {
              trigger: rootRef.current,
              start: "top top",
              end: "70% top",
              scrub: true,
            },
          });
        }

        if (plateauRef.current) {
          gsap.fromTo(
            plateauRef.current,
            { scale: 1.03, y: 14 },
            {
              scale: 0.95,
              y: -26,
              ease: "none",
              scrollTrigger: {
                trigger: plateauRef.current,
                start: "top 75%",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }

        if (irisRef.current) {
          gsap.to(irisRef.current, {
            rotation: 120,
            transformOrigin: "50% 50%",
            ease: "none",
            scrollTrigger: {
              trigger: rootRef.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        }

        if (sheenRef.current) {
          gsap.fromTo(
            sheenRef.current,
            { xPercent: -45 },
            {
              xPercent: 45,
              ease: "none",
              scrollTrigger: {
                trigger: rootRef.current,
                start: "top top",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }
      }, rootRef);

      revert = () => ctx.revert();
    });

    return () => {
      cancelled = true;
      revert?.();
    };
  }, []);

  const featured = projects.slice(0, 3);
  const openProjectModal = (id: string) => {
    window.dispatchEvent(new CustomEvent("open-project", { detail: id }));
  };

  return (
    <header
      ref={rootRef}
      id="top"
      className="relative isolate overflow-hidden pb-16 pt-[calc(var(--nav-h)+56px)]"
      style={{
        backgroundColor: isLight ? "#f5f5f7" : "#000000",
        color: isLight ? "#1d1d1f" : "#f5f5f7",
      }}
    >
      {/* Dynamic Apple Finish Ambient Glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[560px] w-[960px] -translate-x-1/2 rounded-full blur-[120px] transition-colors duration-500"
        style={{
          background: `radial-gradient(circle, ${tokens.glow} 0%, transparent 68%)`,
          opacity: isLight ? 0.35 : 0.78,
        }}
      />

      <div className="mx-auto max-w-[1160px] px-4 text-center sm:px-7">
        <div ref={headlineRef}>
          <div className="inline-flex justify-center">
            <Badge variant="neutral" label={profile.badge} />
          </div>

          <h1 className="mx-auto mt-6 max-w-[920px] font-display text-[clamp(44px,7.5vw,96px)] font-bold leading-[0.98] tracking-[-0.04em]">
            {profile.heroLines.map((line, i) => (
              <span key={line} className="block">
                <span
                  className={i < profile.heroLines.length - 1 ? "apple-metallic-text" : undefined}
                  style={
                    i === profile.heroLines.length - 1
                      ? { color: isLight ? tokens.swatch : tokens.textAccent }
                      : undefined
                  }
                >
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <p
            className={`mx-auto mt-6 max-w-[620px] font-sans text-[17px] leading-relaxed sm:text-[19.5px] ${
              isLight ? "text-[#424245]" : "text-[#a1a1a6]"
            }`}
          >
            {profile.heroLede}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button href="#work" variant="primary" size="lg" label="Explore Selected Work" />
            <Button
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              size="lg"
              label="Download CV"
            />
            <Button href="#contact" variant="secondary" size="lg" label="Get in Touch" />
          </div>

          {/* Apple-style Finish Swatches */}
          <div
            className="mt-8 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-current/10 px-4 py-2"
            style={{
              borderColor: isLight ? "rgba(0,0,0,0.1)" : "rgba(255,255,255,0.12)",
              backgroundColor: isLight ? "rgba(255,255,255,0.75)" : "rgba(255,255,255,0.04)",
            }}
            role="group"
            aria-label="Choose Pro Finish"
          >
            <span className={`mr-1.5 text-[12px] font-semibold ${isLight ? "text-[#6e6e73]" : "text-[#a1a1a6]"}`}>
              Pro Finish
            </span>
            {FINISH_LIST.map((key) => {
              const item = FINISHES[key];
              const active = finish === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFinish(key)}
                  aria-label={`Select ${item.label} finish`}
                  aria-pressed={active}
                  className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12px] font-medium transition-all duration-150 ${
                    active
                      ? isLight
                        ? "bg-black/10 text-[#1d1d1f]"
                        : "bg-white/15 text-white"
                      : isLight
                      ? "text-[#6e6e73] hover:text-[#1d1d1f]"
                      : "text-[#a1a1a6] hover:text-white"
                  }`}
                >
                  <span
                    className="h-3.5 w-3.5 rounded-full border border-white/30"
                    style={{
                      backgroundColor: item.swatch,
                      boxShadow: active ? `0 0 0 2px ${tokens.accent}` : undefined,
                    }}
                    aria-hidden
                  />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Apple Camera-Plateau Machined Showcase + Scrubbed Optical Core */}
        <div
          ref={plateauRef}
          className={`apple-plateau relative mt-14 overflow-hidden rounded-[28px] border p-6 text-left sm:p-8 ${
            isLight ? "border-black/10 bg-white/85" : "border-white/12 bg-[#0d0d11]"
          }`}
        >
          {/* Specular scrubbed light bar */}
          <div
            ref={sheenRef}
            aria-hidden
            className="pointer-events-none absolute -top-24 left-1/2 h-48 w-[420px] -translate-x-1/2 rounded-full blur-[70px]"
            style={{ background: tokens.glow, opacity: isLight ? 0.28 : 0.6 }}
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-[260px_1fr]">
            {/* Scrubbed Variable Aperture Optical Emblem */}
            <div className="flex flex-col items-center justify-center rounded-2xl border border-current/10 p-6 text-center"
              style={{
                borderColor: isLight ? "rgba(0,0,0,0.08)" : "rgba(255,255,255,0.08)",
                backgroundColor: isLight ? "rgba(0,0,0,0.02)" : "rgba(255,255,255,0.025)",
              }}
            >
              <svg width="136" height="136" viewBox="0 0 140 140" aria-hidden>
                <circle
                  cx="70"
                  cy="70"
                  r="60"
                  fill="none"
                  stroke="currentColor"
                  strokeOpacity="0.16"
                  strokeWidth="1.5"
                />
                <circle
                  cx="70"
                  cy="70"
                  r="48"
                  fill="none"
                  stroke={tokens.accent}
                  strokeWidth="2"
                  strokeOpacity="0.7"
                />
                <g ref={irisRef}>
                  {[0, 60, 120, 180, 240, 300].map((deg) => (
                    <path
                      key={deg}
                      d="M70 22 L92 44 L70 54 Z"
                      fill={tokens.accent}
                      fillOpacity="0.22"
                      stroke={tokens.accent}
                      strokeOpacity="0.6"
                      strokeWidth="1"
                      transform={`rotate(${deg} 70 70)`}
                    />
                  ))}
                </g>
                <circle cx="70" cy="70" r="18" fill={tokens.swatch} stroke="currentColor" strokeOpacity="0.25" />
                <text
                  x="70"
                  y="75"
                  textAnchor="middle"
                  fill="#F5F5F7"
                  fontSize="13"
                  fontWeight="700"
                  fontFamily="system-ui, sans-serif"
                >
                  DJ
                </text>
              </svg>
              <span className={`mt-3 text-[12px] font-semibold ${isLight ? "text-[#6e6e73]" : "text-[#a1a1a6]"}`}>
                Pro Architecture · {FINISHES[finish].label}
              </span>
            </div>

            {/* Featured Production Systems Index */}
            <div>
              <div className="mb-4 flex items-center justify-between">
                <span className={`text-[13px] font-semibold ${isLight ? "text-[#6e6e73]" : "text-[#a1a1a6]"}`}>
                  Flagship Production Systems
                </span>
                <span className="text-[12px] font-semibold" style={{ color: isLight ? tokens.swatch : tokens.textAccent }}>
                  Scroll &amp; inspect
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                {featured.map((p) => (
                  <ClickableCard
                    key={p.id}
                    label={`Open ${p.name} case study`}
                    onClick={() => openProjectModal(p.id)}
                    elevation="low"
                    padding={4}
                    width="100%"
                    height="100%"
                  >
                    <div className="flex h-full flex-col justify-between gap-3">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[15px] font-semibold text-[var(--color-text-primary)]">
                            {p.name}
                          </span>
                          <Badge variant="neutral" label={p.year} />
                        </div>
                        <p className="mt-1.5 text-[12.5px] leading-relaxed text-[var(--color-text-secondary)]">
                          {p.tagline}
                        </p>
                      </div>
                      <span
                        className="text-[12px] font-semibold"
                        style={{ color: isLight ? tokens.swatch : tokens.textAccent }}
                      >
                        {p.metrics[0]?.v}
                      </span>
                    </div>
                  </ClickableCard>
                ))}
              </div>
            </div>
          </div>

          {/* 4-column Keynote Metrics Bar */}
          <div
            className="mt-6 grid grid-cols-2 gap-[1px] overflow-hidden rounded-2xl border sm:grid-cols-4"
            style={{
              borderColor: isLight ? "rgba(0,0,0,0.08)" : "rgba(255,255,255,0.08)",
              backgroundColor: isLight ? "rgba(0,0,0,0.06)" : "rgba(255,255,255,0.08)",
            }}
          >
            {stats.map((s) => (
              <div
                key={s.label}
                className="px-5 py-4"
                style={{ backgroundColor: isLight ? "#ffffff" : "#0b0b0f" }}
              >
                <b className="block font-display text-[28px] font-bold leading-none tabular-nums sm:text-[34px]">
                  {s.value}
                </b>
                <span className={`mt-1.5 block text-[12.5px] ${isLight ? "text-[#6e6e73]" : "text-[#a1a1a6]"}`}>
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
