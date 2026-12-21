"use client";
import { useEffect, useRef } from "react";
import { Badge } from "@astryxdesign/core/Badge";
import { Button } from "@astryxdesign/core/Button";
import { Card } from "@astryxdesign/core/Card";
import { education, experience, publications } from "@/data/portfolio";
import { useProFinish } from "@/lib/finishContext";

export default function ExperienceSection() {
  const rootRef = useRef<HTMLElement>(null);
  const { tokens } = useProFinish();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !rootRef.current) return;

    let cancelled = false;
    let revert: (() => void) | null = null;

    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ default: gsap }, { ScrollTrigger }]) => {
      if (cancelled || !rootRef.current) return;
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        gsap.fromTo(
          ".exp-rail-fill",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".exp-list",
              start: "top 78%",
              end: "bottom 65%",
              scrub: true,
            },
          }
        );

        gsap.from(".exp-entry", {
          y: 24,
          opacity: 0,
          duration: 0.65,
          ease: "power3.out",
          stagger: 0.1,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".exp-list",
            start: "top 82%",
            once: true,
          },
        });
      }, rootRef);

      revert = () => ctx.revert();
    });

    return () => {
      cancelled = true;
      revert?.();
    };
  }, []);

  return (
    <section
      ref={rootRef}
      id="experience"
      className="mx-auto max-w-[1160px] px-4 pb-10 pt-20 sm:px-7 md:pt-24"
    >
      <div>
        <p className="text-[13px] font-semibold tracking-wide" style={{ color: tokens.accent }}>
          Timeline
        </p>
        <h2 className="apple-metallic-text mt-2 font-display text-[clamp(32px,4.6vw,56px)] font-bold leading-[1.03] tracking-[-0.03em]">
          Built Through Experience.
        </h2>
        <p className="mt-3 max-w-[600px] text-[var(--color-text-secondary)]">
          Shipping internal AI software, leading university developer chapters, and applied machine learning research.
        </p>
      </div>

      <div className="exp-list relative mt-10 grid gap-6 pl-7 md:pl-0">
        <div
          aria-hidden
          className="absolute bottom-4 left-2 top-3 w-[2px] bg-[var(--color-border)] md:left-[174px]"
        >
          <div
            className="exp-rail-fill h-full w-full origin-top"
            style={{ background: `linear-gradient(180deg, ${tokens.accent} 0%, #f5f5f7 100%)` }}
          />
        </div>

        {experience.map((item) => (
          <div
            key={`${item.role}-${item.org}`}
            className="exp-entry relative grid grid-cols-1 gap-2 md:grid-cols-[190px_1fr] md:gap-8"
          >
            <span
              aria-hidden
              className="absolute -left-[25px] top-2.5 h-3.5 w-3.5 rounded-full border-2 border-[var(--color-background-body)] md:left-[168px]"
              style={{ backgroundColor: tokens.accent }}
            />

            <div className="md:pr-6">
              <b className="block font-display text-[20px] font-bold leading-tight">{item.period}</b>
              <span className="text-[13px] font-semibold" style={{ color: tokens.accent }}>
                {item.type}
              </span>
            </div>

            <Card padding={6} elevation="low">
              <h3 className="font-display text-[19px] font-bold">{item.role}</h3>
              <p className="mt-0.5 text-[14px] font-medium text-[var(--color-text-secondary)]">
                {item.org}
              </p>
              <p className="mt-3 text-[15px] leading-relaxed text-[var(--color-text-secondary)]">
                {item.summary}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {item.tags.map((tag) => (
                  <Badge key={tag} variant="neutral" label={tag} />
                ))}
              </div>
            </Card>
          </div>
        ))}
      </div>

      {/* Genuine Education Record */}
      <div id="education" className="mt-16">
        <p className="text-[13px] font-semibold tracking-wide" style={{ color: tokens.accent }}>
          Education
        </p>
        <h3 className="apple-metallic-text mt-1.5 font-display text-[clamp(26px,3.6vw,40px)] font-bold leading-[1.06] tracking-[-0.025em]">
          Academic Foundation.
        </h3>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {education.map((edu) => (
            <Card key={`${edu.degree}-${edu.institution}`} padding={5} elevation="low" height="100%">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[12.5px] font-semibold text-[var(--color-text-secondary)]">
                  {edu.period}
                </span>
                <Badge variant="info" label={edu.score} />
              </div>
              <h4 className="mt-2 font-display text-[18px] font-bold leading-snug">{edu.degree}</h4>
              <p className="mt-0.5 text-[14px] font-semibold" style={{ color: tokens.textAccent }}>
                {edu.institution}
              </p>
              <p className="mt-2.5 text-[14px] leading-relaxed text-[var(--color-text-secondary)]">
                {edu.focus}
              </p>
            </Card>
          ))}
        </div>
      </div>

      {/* Peer-Reviewed Publications */}
      <div id="publications" className="mt-16">
        <p className="text-[13px] font-semibold tracking-wide" style={{ color: tokens.accent }}>
          Publications
        </p>
        <h3 className="apple-metallic-text mt-1.5 font-display text-[clamp(26px,3.6vw,40px)] font-bold leading-[1.06] tracking-[-0.025em]">
          Research &amp; Papers.
        </h3>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {publications.map((pub) => (
            <Card key={pub.title} padding={6} elevation="low" height="100%">
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[12.5px] font-semibold" style={{ color: tokens.textAccent }}>
                    {pub.date}
                  </span>
                  <Badge variant="neutral" label="Published" />
                </div>
                <h4 className="font-display text-[18px] font-bold leading-snug">{pub.title}</h4>
                <p className="text-[13.5px] font-medium text-[var(--color-text-secondary)]">
                  {pub.venue}
                </p>
                <p className="text-[14.5px] leading-relaxed text-[var(--color-text-secondary)]">
                  {pub.summary}
                </p>
                <div className="mt-1 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-border)] pt-3">
                  <span className="text-[12px] text-[var(--color-text-secondary)]">{pub.metrics}</span>
                  <Button
                    size="sm"
                    variant="secondary"
                    label="Read Paper (DOI)"
                    href={pub.doiUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
