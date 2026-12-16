"use client";
import { useEffect, useState } from "react";
import { Button } from "@astryxdesign/core/Button";
import { StatusDot } from "@astryxdesign/core/StatusDot";
import { Theme } from "@astryxdesign/core/theme";
import { themes, defaultThemeSlug } from "@/astryx-themes";
import { profile } from "@/data/portfolio";
import { useColorMode } from "@/components/AstryxShell";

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
        className={`fixed inset-x-0 top-0 z-50 h-[68px] transition-colors duration-200 ${
          solid
            ? "border-b border-[var(--color-border)] bg-[var(--color-background-body)]/95 text-[var(--color-text-primary)] backdrop-blur-md"
            : "border-b border-white/10 bg-[#0b1120]/90 text-[#f8fafc] backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex h-full max-w-[1280px] items-center gap-4 px-4 sm:px-7">
          <a
            href="#top"
            className="flex items-center gap-2.5 whitespace-nowrap font-display text-[18px] font-bold tracking-tight"
          >
            <svg
              width="32"
              height="32"
              viewBox="0 0 40 40"
              aria-hidden
              className="shrink-0 rounded-[10px]"
            >
              <rect width="40" height="40" rx="10" fill="#0f172a" />
              <rect
                x="1"
                y="1"
                width="38"
                height="38"
                rx="9"
                fill="none"
                stroke="#60a5fa"
                strokeOpacity="0.35"
              />
              <circle cx="20" cy="20" r="11" fill="none" stroke="#38bdf8" strokeWidth="2.2" />
              <path
                d="M20 5.5v4M20 30.5v4M5.5 20h4M30.5 20h4"
                stroke="#f59e0b"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <circle cx="20" cy="20" r="6" fill="#2563eb" />
              <path
                d="M17.2 20.1l2 2 3.8-4.2"
                fill="none"
                stroke="#f8fafc"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>
              <b className={`mr-1.5 font-bold ${solid ? "text-[#2563eb]" : "text-[#60a5fa]"}`}>
                {profile.brand}
              </b>
              {profile.name}
            </span>
          </a>

          <ul className="ml-4 hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => {
              const isActive = active === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className={`inline-flex items-center rounded-full px-3.5 py-1.5 text-[14px] font-medium transition-colors duration-150 ${
                      isActive
                        ? solid
                          ? "bg-[var(--color-accent-muted)] text-[var(--color-text-primary)]"
                          : "bg-white/15 text-white"
                        : solid
                        ? "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
                        : "text-[#cbd5e1] hover:text-white"
                    }`}
                  >
                    {link.label}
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
                  : "border-white/15 bg-white/10 text-[#e2e8f0]"
              }`}
            >
              <StatusDot variant="success" label="Open to work" isPulsing />
              <span>Open to work</span>
            </span>

            <Theme theme={themes[defaultThemeSlug]} mode={solid ? mode : "dark"}>
              <Button
                size="sm"
                variant="secondary"
                label={mode === "light" ? "Dark" : "Light"}
                onClick={toggleMode}
                tooltip={`Switch to ${mode === "light" ? "dark" : "light"} mode`}
              />
            </Theme>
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
                  ? "bg-[var(--color-accent-muted)] text-[#2563eb]"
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
