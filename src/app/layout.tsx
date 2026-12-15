import "./layers.css";
import "./globals.css";
import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import AstryxShell from "@/components/AstryxShell";

const fraunces = Fraunces({
  subsets: ["latin"],
  axes: ["opsz"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dasari Jashwanth — AI Engineer & Full-Stack Builder",
  description:
    "Portfolio of Dasari Jashwanth (DJ): AI Engineer at StylecraftUS building executive dashboards, competitive intelligence, PWAs, and DJ FinVault.",
  openGraph: {
    title: "Dasari Jashwanth — AI Engineer & Full-Stack Builder",
    description:
      "Internal AI tools, executive dashboards, automated pipelines, and full-stack web applications.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body className="pb-[calc(72px+env(safe-area-inset-bottom))] md:pb-0">
        <AstryxShell>{children}</AstryxShell>
      </body>
    </html>
  );
}
