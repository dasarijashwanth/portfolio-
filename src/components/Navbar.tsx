"use client";
import { useEffect, useState } from "react";
import { Button } from "@astryxdesign/core/Button";
import { StatusDot } from "@astryxdesign/core/StatusDot";
import { Theme } from "@astryxdesign/core/theme";
import { themes, defaultThemeSlug } from "@/astryx-themes";
import { profile } from "@/data/portfolio";
import { useColorMode } from "@/components/AstryxShell";
import { useProFinish } from "@/lib/finishContext";
import BrandMark from "@/components/BrandMark";

const NAV_LINKS = [
  { href: "#work", id: "work", label: "Work" },
  { href: "#systems", id: "systems", label: "CraftLens" },
  { href: "#experience", id: "experience", label: "Timeline" },
  { href: "#skills", id: "skills", label: "Specs" },
  { href: "#contact", id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [active, setActive] = useState<string>("work");
  const { mode, toggleMode } = useColorMode();
  const { tokens } = useProFinish();

  useEffect(() => {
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

    return () => observer.disconnect();
  }, []);

  const isLight = mode === "light";

  return (
    <>
      <nav
        aria-label="Primary navigation"
        className={`fixed inset-x-0 top-0 z-50 h-[64px] border-b backdrop-blur-xl transition-colors duration-200 ${
          isLight
            ? "border-black/10 bg-[#f5f5f7]/80 text-[#1d1d1f]"
            : "border-white/10 bg-black/75 text-[#f5f5f7]"
        }`}
      >
        <div className="mx-auto flex h-full max-w-[1200px] items-center gap-4 px-4 sm:px-7">
          <a
            href="#top"
            className="flex items-center gap-2.5 whitespace-nowrap font-display text-[17px] font-semibold tracking-tight"
          >
            <BrandMark accent={tokens.accent} size={30} />
            <span>
              <b className="mr-1.5 font-bold" style={{ color: tokens.textAccent }}>
                {profile.brand}
              </b>
              {profile.name}
            </span>
          </a>

          <ul className="mx-auto hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => {
              const isActive = active === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className={`inline-flex items-center rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-150 ${
                      isActive
                        ? isLight
                          ? "bg-black/10 text-[#1d1d1f]"
                          : "bg-white/15 text-white"
                        : isLight
                        ? "text-[#6e6e73] hover:text-[#1d1d1f]"
                        : "text-[#a1a1a6] hover:text-white"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="ml-auto flex items-center gap-2.5 md:ml-0">
            <span
              className={`hidden items-center gap-2 rounded-full border px-3 py-1 text-[12px] font-medium sm:inline-flex ${
                isLight
                  ? "border-black/10 bg-black/5 text-[#6e6e73]"
                  : "border-white/10 bg-white/5 text-[#a1a1a6]"
              }`}
            >
              <StatusDot variant="success" label="Open to work" isPulsing />
              <span>Available</span>
            </span>

            <Theme theme={themes[defaultThemeSlug]} mode={mode}>
              <Button
                size="sm"
                variant="secondary"
                label={isLight ? "Dark" : "Light"}
                onClick={toggleMode}
                tooltip={`Switch to ${isLight ? "dark" : "light"} mode`}
              />
            </Theme>
          </div>
        </div>
      </nav>

      {/* Mobile bottom dock */}
      <nav
        aria-label="Mobile navigation"
        className={`fixed inset-x-0 bottom-0 z-50 flex border-t px-1.5 pb-[calc(6px+env(safe-area-inset-bottom))] pt-1.5 backdrop-blur-xl md:hidden ${
          isLight
            ? "border-black/10 bg-[#f5f5f7]/95 text-[#1d1d1f]"
            : "border-white/10 bg-[#0b0b0e]/95 text-[#f5f5f7]"
        }`}
      >
        {NAV_LINKS.map((link) => {
          const isActive = active === link.id;
          return (
            <a
              key={link.id}
              href={link.href}
              className={`flex min-h-[46px] flex-1 flex-col items-center justify-center rounded-xl px-1 text-[11px] font-semibold transition-colors ${
                isActive
                  ? isLight
                    ? "bg-[#1d1d1f] text-white"
                    : "bg-white text-black"
                  : isLight
                  ? "text-[#6e6e73]"
                  : "text-[#a1a1a6]"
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
