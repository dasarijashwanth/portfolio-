"use client";
import { useEffect, useRef } from "react";
import { Badge } from "@astryxdesign/core/Badge";
import { Card } from "@astryxdesign/core/Card";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { experience } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

export default function ExperienceSection() {
  const rootRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !rootRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".exp-rail-fill",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".exp-list",
            start: "top 75%",
            end: "bottom 65%",
            scrub: true,
          },
        }
      );

      gsap.utils.toArray<HTMLElement>(".exp-dot").forEach((dot) => {
        gsap.fromTo(
          dot,
          { scale: 0.5, backgroundColor: "#c8cbbd" },
          {
            scale: 1,
            backgroundColor: "#0e7a4f",
            duration: 0.45,
            ease: "back.out(2.5)",
            scrollTrigger: {
              trigger: dot,
              start: "top 72%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }, rootRef);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      ref={rootRef}
      id="experience"
      data-shape-index="3"
      className="mx-auto max-w-[1280px] px-4 pb-8 pt-20 sm:px-7 md:pt-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      >
        <p className="text-[13px] font-semibold text-[var(--color-accent)]">Timeline</p>
        <h2
          data-skew
          className="mt-2 font-display text-[clamp(32px,4.2vw,52px)] font-semibold leading-[1.02] tracking-[-0.022em]"
        >
          Experience &amp; Recognition
        </h2>
        <p className="mt-2.5 max-w-[600px] text-[var(--color-text-secondary)]">
          Shipping internal AI software, leading developer communities, and applied machine learning research.
        </p>
      </motion.div>

      <div className="exp-list relative mt-10 grid gap-6 pl-7 md:pl-0">
        <div
          aria-hidden
          className="absolute bottom-4 left-2 top-3 w-[2px] bg-[var(--color-border)] md:left-[174px]"
        >
          <div className="exp-rail-fill h-full w-full origin-top bg-gradient-to-b from-[#0e7a4f] to-[#f2c14e]" />
        </div>

        {experience.map((item, idx) => (
          <motion.div
            key={item.role}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="relative grid grid-cols-1 gap-2 md:grid-cols-[190px_1fr] md:gap-8"
          >
            <span
              aria-hidden
              className="exp-dot absolute -left-[25px] top-2.5 h-3.5 w-3.5 rounded-full border-2 border-[var(--color-background-body)] bg-[#0e7a4f] md:left-[168px]"
            />

            <div className="md:sticky md:top-24 md:pr-6">
              <b className="block font-display text-[24px] font-semibold leading-tight">
                {item.period}
              </b>
              <span className="text-[13px] font-semibold text-[var(--color-accent)]">
                {item.type}
              </span>
            </div>

            <Card padding={6} elevation="low">
              <h3 className="text-[19px] font-semibold">{item.role}</h3>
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
          </motion.div>
        ))}
      </div>
    </section>
  );
}
