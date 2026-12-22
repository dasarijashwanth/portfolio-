"use client";
import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Badge } from "@astryxdesign/core/Badge";
import { Card } from "@astryxdesign/core/Card";
import { education, experience, publications } from "@/data/portfolio";
import { useProFinish } from "@/lib/finishContext";

export default function ExperienceSection() {
  const rootRef = useRef<HTMLElement>(null);
  const asteriskRef = useRef<HTMLSpanElement>(null);
  const prefersReduced = useReducedMotion();
  const { tokens } = useProFinish();

  useEffect(() => {
    if (prefersReduced || !rootRef.current || !asteriskRef.current) return;

    let cancelled = false;
    let revert: (() => void) | null = null;

    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ default: gsap }, { ScrollTrigger }]) => {
      if (cancelled || !rootRef.current || !asteriskRef.current) return;
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        gsap.to(asteriskRef.current, {
          rotation: 360,
          transformOrigin: "50% 50%",
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top 85%",
            end: "bottom 20%",
            scrub: true,
          },
        });
      }, rootRef);

      ScrollTrigger.refresh();
      revert = () => ctx.revert();
    });

    return () => {
      cancelled = true;
      revert?.();
    };
  }, [prefersReduced]);

  return (
    <section
      ref={rootRef}
      id="experience"
      className="bg-[#ECEBE6] py-20 text-[#121212] md:py-28"
    >
      <div className="mx-auto max-w-[1220px] px-4 sm:px-7">
        {/* Mixed Solid + Outlined Editorial Header (inspired by tidy-nectarine) */}
        <div className="flex flex-wrap items-center gap-4 border-b border-[#121212]/20 pb-8">
          <span
            ref={asteriskRef}
            aria-hidden
            className="inline-block font-display text-[clamp(44px,6vw,78px)] font-extrabold leading-none"
            style={{ color: tokens.swatch }}
          >
            ✻
          </span>
          <h2 className="font-poster text-[clamp(48px,7.5vw,98px)] font-extrabold uppercase leading-[0.88] tracking-[-0.01em] text-[#121212]">
            EXPERIENCE <span className="outline-ink">&amp; CREDENTIALS</span>
          </h2>
        </div>

        {/* Ruled Experience Rows */}
        <div className="exp-rows mt-4">
          {experience.map((item, idx) => (
            <motion.div
              key={`${item.role}-${item.org}`}
              initial={prefersReduced ? false : { y: 18, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.45, delay: prefersReduced ? 0 : idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="exp-row grid grid-cols-1 gap-4 border-b border-[#121212]/15 py-7 md:grid-cols-[200px_1fr_auto] md:items-start md:gap-8"
            >
              <div>
                <span className="block font-mono-label text-[12px] font-semibold uppercase tracking-wider text-[#5D5C57]">
                  {String(idx + 1).padStart(2, "0")} · {item.period}
                </span>
                <span className="mt-1 block font-mono-label text-[11.5px]" style={{ color: tokens.accentLightText }}>
                  {item.type}
                </span>
              </div>

              <div>
                <h3 className="font-display text-[22px] font-bold leading-snug text-[#121212]">
                  {item.role}
                </h3>
                <p className="mt-0.5 text-[14.5px] font-semibold text-[#5D5C57]">{item.org}</p>
                <p className="mt-2.5 max-w-[66ch] text-[15px] leading-relaxed text-[#5D5C57]">
                  {item.summary}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 md:max-w-[260px] md:justify-end">
                {item.tags.map((tag) => (
                  <Badge key={tag} variant="neutral" label={tag} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Genuine Education 2x2 Architectural Grid */}
        <div id="education" className="mt-20">
          <div className="flex flex-wrap items-baseline justify-between gap-3 pb-5">
            <div>
              <span className="font-mono-label text-[12px] uppercase tracking-[0.12em] text-[#5D5C57]">
                [ ACADEMIC RECORD ]
              </span>
              <h3 className="mt-1 font-poster text-[clamp(36px,5vw,60px)] font-extrabold uppercase leading-none text-[#121212]">
                EDUCATION
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {education.map((edu) => (
              <Card key={`${edu.degree}-${edu.institution}`} padding={6} elevation="low" height="100%">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-label text-[12px] font-semibold text-[#5D5C57]">
                    {edu.period}
                  </span>
                  <Badge variant="info" label={edu.score} />
                </div>
                <h4 className="mt-3 font-display text-[20px] font-bold leading-snug text-[#121212]">
                  {edu.degree}
                </h4>
                <p className="mt-0.5 text-[14.5px] font-semibold" style={{ color: tokens.accentLightText }}>
                  {edu.institution}
                </p>
                <p className="mt-2.5 text-[14px] leading-relaxed text-[#5D5C57]">{edu.focus}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Peer-Reviewed Publications Ruled Rows (gojett journal style) */}
        <div id="publications" className="mt-20">
          <div className="pb-5">
            <span className="font-mono-label text-[12px] uppercase tracking-[0.12em] text-[#5D5C57]">
              [ PEER-REVIEWED RESEARCH ]
            </span>
            <h3 className="mt-1 font-poster text-[clamp(36px,5vw,60px)] font-extrabold uppercase leading-none text-[#121212]">
              PUBLICATIONS
            </h3>
          </div>

          <div className="border-t border-[#121212]/20">
            {publications.map((pub) => (
              <div
                key={pub.title}
                className="grid grid-cols-1 items-center gap-4 border-b border-[#121212]/15 py-6 md:grid-cols-[170px_1fr_auto] md:gap-8"
              >
                <span className="font-mono-label text-[12px] font-semibold text-[#5D5C57]">
                  {pub.date}
                </span>

                <div>
                  <h4 className="font-display text-[20px] font-bold leading-snug text-[#121212]">
                    {pub.title}
                  </h4>
                  <p className="mt-1 text-[13.5px] font-medium text-[#5D5C57]">
                    {pub.venue} · {pub.metrics}
                  </p>
                  <p className="mt-2 max-w-[66ch] text-[14.5px] leading-relaxed text-[#5D5C57]">
                    {pub.summary}
                  </p>
                </div>

                <a
                  href={pub.doiUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Read paper ${pub.title} (DOI)`}
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#121212]/25 text-[16px] font-bold text-[#121212] transition-all duration-200 hover:rotate-45 hover:bg-[#121212] hover:text-[#ECEBE6]"
                >
                  ↗
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
