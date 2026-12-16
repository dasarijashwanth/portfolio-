"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@astryxdesign/core/Button";
import { StatusDot } from "@astryxdesign/core/StatusDot";
import { profile } from "@/data/portfolio";
import { useColorMode } from "@/components/AstryxShell";
import RollText from "@/components/RollText";

const NAV_LINKS = [
  { href: "#work", id: "work", label: "Work" },
  { href: "#systems", id: "systems", label: "Systems" },
  { href: "#experience", id: "experience", label: "Timeline" },
  { href: "#skills", id: "skills", label: "Skills" },
  { href: "#contact", id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [solid, setSolid] = useState(false);
  const [active, setActive] = useState<string>("work");
  const { mode, toggleMode } = useColorMode();

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    NAV_LINKS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <nav
        aria-label="Primary navigation"
        className={`fixed inset-x-0 top-0 z-50 h-[66px] transition-colors duration-300 ${
          solid
            ? "border-b border-[var(--color-border)] bg-[var(--color-background-body)]/92 text-[var(--color-text-primary)] backdrop-blur-md"
            : "bg-[#0b3d2c]/85 text-[#f6f3ec] backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex h-full max-w-[1280px] items-center gap-4 px-4 sm:px-7">
          <a
            href="#top"
            aria-label="DJ — Dasari Jashwanth home"
            data-cursor="explore"
            className="group flex items-center gap-2.5 whitespace-nowrap font-display text-[19px] font-semibold tracking-tight"
          >
            <svg
              width="34"
              height="34"
              viewBox="0 0 40 40"
              aria-hidden
              className="shrink-0 rounded-[11px] shadow-[0_6px_16px_-8px_rgba(0,0,0,0.45)]"
            >
              <rect width="40" height="40" rx="11" fill="#0b3d2c" />
              <rect
                x="1"
                y="1"
                width="38"
                height="38"
                rx="10"
                fill="none"
                stroke="#f2c14e"
                strokeOpacity="0.35"
              />
              <g className="origin-[20px_20px] transition-transform duration-700 ease-out group-hover:rotate-180">
                <circle cx="20" cy="20" r="12" fill="none" stroke="#f2c14e" strokeWidth="2.4" />
                <path
                  d="M20 5.5v4.2M20 30.3v4.2M5.5 20h4.2M30.3 20h4.2"
                  stroke="#f2c14e"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
              </g>
              <circle cx="20" cy="20" r="6.6" fill="#f2c14e" />
              <path
                d="M16.9 20.2l2.1 2.1 4.2-4.6"
                fill="none"
                stroke="#0b3d2c"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>
              <b className={`mr-1 font-sans font-extrabold ${solid ? "text-[var(--color-accent)]" : "text-[#f2c14e]"}`}>
                {profile.brand}
              </b>
              {profile.name}
            </span>
          </a>

          <ul className="ml-3 hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => {
              const isActive = active === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={link.href}
                    data-cursor="explore"
                    className={`group relative inline-flex items-center rounded-full px-3.5 py-1.5 text-[14px] font-medium transition-opacity ${
                      isActive ? "opacity-100" : "opacity-80 hover:opacity-100"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="navActivePill"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className={`absolute inset-0 -z-10 rounded-full ${
                          solid ? "bg-[var(--color-accent-muted)]" : "bg-white/15"
                        }`}
                      />
                    )}
                    <RollText text={link.label} />
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="ml-auto flex items-center gap-2.5">
            <span
              className={`hidden items-center gap-2 rounded-full border px-3 py-1 text-[12.5px] font-medium sm:inline-flex ${
                solid
                  ? "border-[var(--color-border)] bg-[var(--color-background-surface)] text-[var(--color-text-secondary)]"
                  : "border-white/15 bg-white/10 text-[#f6f3ec]"
              }`}
            >
              <StatusDot variant="success" label="Open to work" isPulsing />
              <span>Open to work</span>
            </span>

            <Button
              size="sm"
              variant={solid ? "secondary" : "ghost"}
              label={mode === "light" ? "Dark" : "Light"}
              onClick={toggleMode}
              tooltip={`Switch to ${mode === "light" ? "dark" : "light"} mode`}
            />
          </div>
        </div>
      </nav>

      {/* Mobile bottom dock */}
      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-0 bottom-0 z-50 flex border-t border-[var(--color-border)] bg-[var(--color-background-body)]/95 px-1.5 pb-[calc(6px+env(safe-area-inset-bottom))] pt-1.5 backdrop-blur-md md:hidden"
      >
        {NAV_LINKS.map((link) => {
          const isActive = active === link.id;
          return (
            <a
              key={link.id}
              href={link.href}
              className={`flex min-h-[46px] flex-1 flex-col items-center justify-center rounded-xl px-1 text-[11px] font-semibold transition-colors ${
                isActive
                  ? "bg-[var(--color-accent-muted)] text-[var(--color-accent)]"
                  : "text-[var(--color-text-secondary)]"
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
