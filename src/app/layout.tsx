import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Fraunces, Fredoka, Nunito, Plus_Jakarta_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { launched, site } from "@/lib/site";
import "./globals.css";

// Clubhouse type: Fredoka for headings and the mark, Nunito for reading.
const fredoka = Fredoka({ subsets: ["latin"], variable: "--font-fredoka", display: "swap" });
const nunito = Nunito({ subsets: ["latin"], variable: "--font-nunito", display: "swap" });
// Design system v1 themes: Fraunces for Front porch headings, Plus Jakarta Sans for Calling card.
const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", display: "swap" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });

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
      className={`h-full antialiased ${fredoka.variable} ${nunito.variable} ${fraunces.variable} ${jakarta.variable}`}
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
