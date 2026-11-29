import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Figtree, Fredoka, Nunito, Space_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { launched, site } from "@/lib/site";
import "./globals.css";

// Mockup round: each direction uses its own pair. After Gate 2 keep only the winner's.
const fredoka = Fredoka({ subsets: ["latin"], variable: "--font-fredoka", display: "swap" });
const nunito = Nunito({ subsets: ["latin"], variable: "--font-nunito", display: "swap" });
const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree", display: "swap" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk", display: "swap" });

// Vercel serves the analytics scripts; anywhere else (local builds, tests) they would 404.
const onVercel = Boolean(process.env.VERCEL);

export const metadata: Metadata = {
  metadataBase: new URL("https://www.monkeylovestack.com"),
  title: site.name,
  description: site.tagline,
  // Nothing is indexable until factory.json says the site is launched.
  robots: launched ? { index: true, follow: true } : { index: false, follow: false },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`h-full antialiased ${fredoka.variable} ${nunito.variable} ${figtree.variable} ${spaceGrotesk.variable}`}
    >
      <body className="flex min-h-full flex-col bg-canvas font-body text-ink">
        {children}
        {onVercel ? (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        ) : null}
      </body>
    </html>
  );
}
