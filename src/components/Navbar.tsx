"use client";
import { useEffect, useState } from "react";
import { profile } from "@/data/portfolio";

const NAV_ITEMS = [
  { id: "hero", label: "Intro" },
  { id: "about", label: "About" },
  { id: "work", label: "Projects" },
  { id: "research", label: "Research" },
  { id: "experience", label: "Experience" },
  { id: "toolkit", label: "Toolkit" },
  { id: "contact", label: "Contact" },
] as const;

export default function Navbar() {
  const [active, setActive] = useState<string>("hero");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-4 z-50 px-4 sm:px-7">
        <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-3">
          {/* Left Pill */}
          <a
            href="#hero"
            className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/95 px-4 py-2 font-mono text-[13px] font-medium text-[#111827] backdrop-blur-sm transition-colors hover:border-black/25"
          >
            <span className="h-2 w-2 rounded-full bg-[#142E96]" aria-hidden />
            <span>~/{profile.slug}</span>
          </a>

          {/* Center Pill Navigation */}
          <nav
            aria-label="Primary navigation"
            className="pointer-events-auto hidden items-center gap-0.5 rounded-full border border-black/10 bg-white/95 p-1 backdrop-blur-sm lg:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = active === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[12px] transition-colors ${
                    isActive
                      ? "bg-[#FDE8E2] font-medium text-[#9A3412]"
                      : "text-[#4B5563] hover:text-[#111827]"
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isActive ? "bg-[#C2410C]" : "bg-[#9CA3AF]/60"
                    }`}
                    aria-hidden
                  />
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right Download CV Cobalt Pill */}
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="pointer-events-auto inline-flex items-center rounded-full bg-[#142E96] px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[#1E40AF]"
          >
            Download CV
          </a>
        </div>
      </header>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-0 bottom-0 z-50 flex border-t border-black/10 bg-[#F8F7F4]/95 px-1.5 pb-[calc(6px+env(safe-area-inset-bottom))] pt-1.5 backdrop-blur-md md:hidden"
      >
        {[
          { id: "work", label: "Work" },
          { id: "research", label: "Research" },
          { id: "experience", label: "Exp" },
          { id: "toolkit", label: "Tools" },
          { id: "contact", label: "Contact" },
        ].map((item) => {
          const isActive = active === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`flex min-h-[42px] flex-1 items-center justify-center rounded-full font-mono text-[11px] font-medium transition-colors ${
                isActive ? "bg-[#142E96] text-white" : "text-[#4B5563]"
              }`}
            >
              {item.label}
            </a>
          );
        })}
      </nav>
    </>
  );
}
