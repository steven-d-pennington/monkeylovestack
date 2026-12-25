import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Fredoka, Nunito, Plus_Jakarta_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { JsonLd, siteStructuredData } from "@/components/seo/JsonLd";
import { brandName, defaultDescription, defaultTitle, indexable, ownerName, siteUrl } from "@/lib/seo";
import "./globals.css";

// Fredoka draws the wordmark. Nunito is only the fallback body font outside a theme, so it is not preloaded.
// Plus Jakarta Sans is the Calling card theme's type. (Fraunces, the unused Front porch font, was dropped for speed.)
const fredoka = Fredoka({ subsets: ["latin"], variable: "--font-fredoka", display: "swap" });
const nunito = Nunito({ subsets: ["latin"], variable: "--font-nunito", display: "swap", preload: false });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });

// Vercel serves the analytics scripts; anywhere else (local builds, tests) they would 404.
const onVercel = Boolean(process.env.VERCEL);

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: defaultTitle, template: `%s | ${brandName}` },
  description: defaultDescription,
  applicationName: brandName,
  authors: [{ name: ownerName, url: siteUrl }],
  creator: ownerName,
  openGraph: {
    type: "website",
    siteName: brandName,
    locale: "en_US",
    title: defaultTitle,
    description: defaultDescription,
  },
  twitter: { card: "summary_large_image", title: defaultTitle, description: defaultDescription },
  // Nothing is indexable until launch, and previews never are (src/lib/seo.ts).
  robots: indexable ? { index: true, follow: true } : { index: false, follow: false },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`h-full antialiased ${fredoka.variable} ${nunito.variable} ${jakarta.variable}`}
    >
      <body className="flex min-h-full flex-col bg-canvas font-body text-ink">
        <JsonLd data={siteStructuredData()} />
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
