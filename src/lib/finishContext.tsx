"use client";
import { createContext, useContext, useState } from "react";

export type ProFinish = "burgundy" | "glacier" | "silver" | "obsidian";

export const FINISHES: Record<
  ProFinish,
  {
    id: ProFinish;
    label: string;
    swatch: string;
    accent: string;
    accentSoft: string;
    glow: string;
    ring: string;
    textAccent: string;
  }
> = {
  burgundy: {
    id: "burgundy",
    label: "Burgundy",
    swatch: "#8E1D39",
    accent: "#D9486C",
    accentSoft: "rgba(217, 72, 108, 0.16)",
    glow: "rgba(142, 29, 57, 0.42)",
    ring: "rgba(217, 72, 108, 0.45)",
    textAccent: "#F47290",
  },
  glacier: {
    id: "glacier",
    label: "Glacier",
    swatch: "#9CC9EB",
    accent: "#6BB8F2",
    accentSoft: "rgba(107, 184, 242, 0.16)",
    glow: "rgba(107, 184, 242, 0.34)",
    ring: "rgba(156, 201, 235, 0.45)",
    textAccent: "#9CD2FA",
  },
  silver: {
    id: "silver",
    label: "Silver",
    swatch: "#D4D4D8",
    accent: "#E4E4E7",
    accentSoft: "rgba(228, 228, 231, 0.14)",
    glow: "rgba(212, 212, 216, 0.25)",
    ring: "rgba(228, 228, 231, 0.4)",
    textAccent: "#F5F5F7",
  },
  obsidian: {
    id: "obsidian",
    label: "Black",
    swatch: "#27272A",
    accent: "#A1A1AA",
    accentSoft: "rgba(161, 161, 170, 0.14)",
    glow: "rgba(113, 113, 122, 0.28)",
    ring: "rgba(161, 161, 170, 0.36)",
    textAccent: "#D4D4D8",
  },
};

const FinishContext = createContext<{
  finish: ProFinish;
  setFinish: (f: ProFinish) => void;
  tokens: (typeof FINISHES)[ProFinish];
}>({
  finish: "burgundy",
  setFinish: () => {},
  tokens: FINISHES.burgundy,
});

export function FinishProvider({ children }: { children: React.ReactNode }) {
  const [finish, setFinish] = useState<ProFinish>("burgundy");
  return (
    <FinishContext.Provider value={{ finish, setFinish, tokens: FINISHES[finish] }}>
      {children}
    </FinishContext.Provider>
  );
}

export const useProFinish = () => useContext(FinishContext);
