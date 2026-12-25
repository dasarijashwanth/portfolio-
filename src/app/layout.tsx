import "./layers.css";
import "./globals.css";
import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import AstryxShell from "@/components/AstryxShell";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-instrument-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-jashwanth-dasari.vercel.app"),
  title: "Jashwanth Dasari — AI Engineer & Data Scientist",
  description:
    "Jashwanth Dasari (DJ) — AI Engineer at StylecraftUS building internal AI platforms, ML models, dashboards, and automation systems.",
  openGraph: {
    title: "Jashwanth Dasari — AI Engineer & Data Scientist",
    description:
      "AI Engineer at StylecraftUS · M.S. Data Science, Florida Atlantic University (3.88 GPA).",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="light"
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable}`}
    >
      <body className="bg-[#F8F7F4] text-[#111827] pb-[calc(68px+env(safe-area-inset-bottom))] md:pb-0">
        <AstryxShell>{children}</AstryxShell>
      </body>
    </html>
  );
}
