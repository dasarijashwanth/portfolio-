"use client";
import { useEffect, useState } from "react";
import { FINISHES, useProFinish } from "@/lib/finishContext";

const NAV_LINKS = [
  { href: "#work", id: "work", label: "Work" },
  { href: "#results", id: "results", label: "Results" },
  { href: "#experience", id: "experience", label: "Timeline" },
  { href: "#skills", id: "skills", label: "Stack" },
  { href: "#contact", id: "contact", label: "Contact" },
];

const LABELS: Record<string, string> = {
  top: "Hero",
  work: "Work",
  results: "Results",
  systems: "Systems",
  experience: "Timeline",
  skills: "Philosophy",
  contact: "Contact",
};

export default function Navbar() {
  const [active, setActive] = useState<string>("top");
  const [pct, setPct] = useState<number>(0);
  const { finish, setFinish, tokens } = useProFinish();

  useEffect(() => {
    const ids = ["top", "work", "results", "systems", "experience", "skills", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const val = max > 0 ? Math.min(100, Math.max(0, Math.round((window.scrollY / max) * 100))) : 0;
      setPct(val);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-3 z-50 px-3 sm:px-6">
        <nav
          aria-label="Primary navigation"
          className="pointer-events-auto mx-auto flex max-w-[1220px] items-center justify-between gap-3 rounded-[20px] border border-white/15 bg-[#121212] px-4 py-2 text-[#ECEBE6]"
        >
          {/* Left: Monogram + Route breadcrumb */}
          <a href="#top" className="flex items-center gap-2.5 whitespace-nowrap">
            <span className="font-display text-[17px] font-extrabold tracking-tight text-[#ECEBE6]">
              DJ<sup className="ml-0.5 text-[10px] font-semibold">®</sup>
            </span>
            <span className="hidden font-mono-label text-[11.5px] text-[#8F8D85] sm:inline">
              / Home / <span className="text-[#ECEBE6]">{LABELS[active] || "Hero"}</span>
            </span>
          </a>

          {/* Center links */}
          <ul className="hidden items-center gap-6 md:flex">
            {NAV_LINKS.map((link) => {
              const isActive = active === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className={`text-[13px] font-medium transition-colors duration-150 ${
                      isActive ? "text-[#ECEBE6]" : "text-[#9A9890] hover:text-[#ECEBE6]"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right status + progress % + accent switch + Let's talk */}
          <div className="flex items-center gap-2.5">
            <span className="hidden items-center gap-2 font-mono-label text-[11.5px] text-[#9A9890] xl:inline-flex">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: tokens.accent }}
                aria-hidden
              />
              <span>AI Engineer @ StylecraftUS</span>
              <span className="ml-1 tabular-nums text-[#ECEBE6]">{String(pct).padStart(2, "0")}%</span>
            </span>

            <div
              className="hidden items-center gap-1 sm:flex"
              role="group"
              aria-label="Choose accent color"
            >
              {(["vermilion", "cobalt"] as const).map((key) => {
                const f = FINISHES[key];
                const isSelected = finish === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setFinish(key)}
                    aria-label={`${f.label} accent`}
                    aria-pressed={isSelected}
                    className="grid h-6 w-6 place-items-center rounded-full text-[10px] font-bold text-white transition-transform hover:scale-105"
                    style={{
                      backgroundColor: f.swatch,
                      boxShadow: isSelected ? "0 0 0 2px #ECEBE6" : undefined,
                    }}
                  >
                    {key === "vermilion" ? "S" : "C"}
                  </button>
                );
              })}
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#ECEBE6] py-1 pl-3.5 pr-1 text-[12.5px] font-semibold text-[#121212] transition-colors hover:bg-white"
            >
              <span>Let&apos;s talk</span>
              <span
                className="grid h-6 w-6 place-items-center rounded-full text-[13px] font-bold text-white"
                style={{ backgroundColor: tokens.swatch }}
                aria-hidden
              >
                →
              </span>
            </a>
          </div>
        </nav>
      </header>

      {/* Mobile bottom dock */}
      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-0 bottom-0 z-50 flex border-t border-white/15 bg-[#121212] px-1.5 pb-[calc(6px+env(safe-area-inset-bottom))] pt-1.5 text-[#ECEBE6] md:hidden"
      >
        {NAV_LINKS.map((link) => {
          const isActive = active === link.id;
          return (
            <a
              key={link.id}
              href={link.href}
              className={`flex min-h-[46px] flex-1 flex-col items-center justify-center rounded-xl px-1 text-[11px] font-semibold transition-colors ${
                isActive ? "bg-[#ECEBE6] text-[#121212]" : "text-[#9A9890]"
              }`}
            >
              {link.label}
            </a>
          );
        })}
      </nav>
    </>
  );
}
