"use client";
import { createContext, useContext, useState } from "react";

export type ProFinish = "vermilion" | "cobalt" | "obsidian" | "emerald";

export const FINISHES: Record<
  ProFinish,
  {
    id: ProFinish;
    label: string;
    swatch: string;
    accent: string;
    accentDarkText: string;
    accentLightText: string;
  }
> = {
  vermilion: {
    id: "vermilion",
    label: "Signal",
    swatch: "#FF4518",
    accent: "#FF4518",
    accentDarkText: "#FF6B47",
    accentLightText: "#C92E0A",
  },
  cobalt: {
    id: "cobalt",
    label: "Cobalt",
    swatch: "#2541E8",
    accent: "#3B5BFF",
    accentDarkText: "#8FA2FF",
    accentLightText: "#1E36C9",
  },
  obsidian: {
    id: "obsidian",
    label: "Ink",
    swatch: "#121212",
    accent: "#ECEBE6",
    accentDarkText: "#EDEAE3",
    accentLightText: "#121212",
  },
  emerald: {
    id: "emerald",
    label: "Lime",
    swatch: "#0F8A4B",
    accent: "#22C55E",
    accentDarkText: "#4ADE80",
    accentLightText: "#0C6E3B",
  },
};

const FinishContext = createContext<{
  finish: ProFinish;
  setFinish: (f: ProFinish) => void;
  tokens: (typeof FINISHES)[ProFinish];
}>({
  finish: "vermilion",
  setFinish: () => {},
  tokens: FINISHES.vermilion,
});

export function FinishProvider({ children }: { children: React.ReactNode }) {
  const [finish, setFinish] = useState<ProFinish>("vermilion");
  return (
    <FinishContext.Provider value={{ finish, setFinish, tokens: FINISHES[finish] }}>
      {children}
    </FinishContext.Provider>
  );
}

export const useProFinish = () => useContext(FinishContext);
