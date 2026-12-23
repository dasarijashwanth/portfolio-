"use client";
import { Badge } from "@astryxdesign/core/Badge";
import { Card } from "@astryxdesign/core/Card";
import { experience } from "@/data/portfolio";

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-[1280px] px-4 pb-8 pt-20 sm:px-7 md:pt-24"
    >
      <div>
        <p className="text-[13px] font-semibold text-[#2563eb]">Timeline</p>
        <h2 className="mt-2 font-display text-[clamp(30px,4vw,48px)] font-bold leading-[1.06] tracking-[-0.025em]">
          Experience &amp; Recognition
        </h2>
        <p className="mt-2.5 max-w-[600px] text-[var(--color-text-secondary)]">
          Shipping internal AI software, leading developer communities, and applied machine learning research.
        </p>
      </div>

      <div className="relative mt-10 grid gap-6 pl-7 md:pl-0">
        <div
          aria-hidden
          className="absolute bottom-4 left-2 top-3 w-[2px] bg-gradient-to-b from-[#2563eb] via-[#60a5fa] to-[#f59e0b] md:left-[174px]"
        />

        {experience.map((item) => (
          <div
            key={item.role}
            className="relative grid grid-cols-1 gap-2 md:grid-cols-[190px_1fr] md:gap-8"
          >
            <span
              aria-hidden
              className="absolute -left-[25px] top-2.5 h-3.5 w-3.5 rounded-full border-2 border-[var(--color-background-body)] bg-[#2563eb] md:left-[168px]"
            />

            <div className="md:pr-6">
              <b className="block font-display text-[22px] font-bold leading-tight">
                {item.period}
              </b>
              <span className="text-[13px] font-semibold text-[#2563eb]">
                {item.type}
              </span>
            </div>

            <Card padding={6} elevation="low">
              <h3 className="text-[18.5px] font-semibold">{item.role}</h3>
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
    </section>
  );
}
