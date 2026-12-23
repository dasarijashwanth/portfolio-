import "./layers.css";
import "./globals.css";
import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import AstryxShell from "@/components/AstryxShell";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-murex-zeta-76.vercel.app"),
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
    <html lang="en" data-theme="light" className={`${spaceGrotesk.variable} ${plusJakarta.variable}`}>
      <body className="pb-[calc(72px+env(safe-area-inset-bottom))] md:pb-0">
        <AstryxShell>{children}</AstryxShell>
      </body>
    </html>
  );
}
