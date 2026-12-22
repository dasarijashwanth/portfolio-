import "./layers.css";
import "./globals.css";
import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  Geist_Mono,
  Plus_Jakarta_Sans,
  Sofia_Sans_Extra_Condensed,
} from "next/font/google";
import AstryxShell from "@/components/AstryxShell";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const sofiaPoster = Sofia_Sans_Extra_Condensed({
  subsets: ["latin"],
  variable: "--font-poster",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-jashwanth-dasari.vercel.app"),
  title: "Jashwanth Dasari — AI Engineer & Data Scientist",
  description:
    "Jashwanth Dasari (DJ) — AI Engineer at StylecraftUS building internal AI tools, ML models, executive dashboards, and DJ FinVault.",
  openGraph: {
    title: "Jashwanth Dasari — AI Engineer & Data Scientist",
    description:
      "Internal AI tools, executive dashboards, machine learning models, and full-stack web software.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="light"
      className={`${bricolage.variable} ${sofiaPoster.variable} ${plusJakarta.variable} ${geistMono.variable}`}
    >
      <body className="bg-[#ECEBE6] text-[#121212] pb-[calc(72px+env(safe-area-inset-bottom))] md:pb-0">
        <AstryxShell>{children}</AstryxShell>
      </body>
    </html>
  );
}
