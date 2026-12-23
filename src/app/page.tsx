import Image from "next/image";
import { ExampleBooking, ExampleStore } from "@/components/system/ExampleLayouts";
import {
  About,
  Contact,
  Footer,
  Header,
  HeroButtons,
  Process,
  Promises,
  Services,
  Statement,
  Ticker,
  Work,
} from "@/components/system/Sections";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({ path: "/" });

// The home page: "Calling card", picked by Steven on 2026-12-23 (D-009), with the motion
// layer he asked for the same day (src/styles/motion.css). It carries the newsletter's
// calling card (banner E) onto the site: white, a crisp navy outline, the original logo.
export default function Home() {
  return (
    <div data-theme="card" className="flex-1">
      <Header />
      <main id="top">
        <section className="ds-hero relative overflow-clip">
          <div className="ds-hero-backdrop" aria-hidden="true" />
          <div className="ds-glow ds-glow-a" aria-hidden="true" />
          <div className="ds-glow ds-glow-b" aria-hidden="true" />
          <div className="ds-container relative grid items-center gap-12 py-14 md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] md:py-24">
            <div>
              <div className="ds-rise flex items-center gap-4" aria-hidden="true">
                <Image src="/brand/stack-original-sm.webp" alt="" width={84} height={103} priority />
                <p className="ds-wordmark text-3xl">
                  <span className="ds-wordmark-top">Monkey</span>{" "}
                  <span className="ds-wordmark-bottom">LoveStack</span>
                </p>
              </div>
              <h1 className="ds-display ds-rise ds-rise-2 mt-8 md:!text-[4.25rem]">{site.tagline}</h1>
              <p className="ds-lead ds-rise ds-rise-3 mt-6 max-w-xl">{site.intro}</p>
              <div className="ds-rise ds-rise-3 mt-8">
                <HeroButtons />
              </div>
            </div>
            <div className="ds-tilt-stage">
              <div className="ds-tilt relative pb-12 pr-6">
                <ExampleStore />
                <div className="ds-tilt-float absolute bottom-0 right-0">
                  <div className="ds-float">
                    <ExampleBooking />
                  </div>
                </div>
              </div>
              <p className="mt-3 text-sm text-muted">Example layouts, not real clients.</p>
            </div>
          </div>
        </section>
        <Ticker />
        <div className="border-b-2 border-[var(--t-outline)] py-6">
          <div className="ds-container">
            <Promises />
          </div>
        </div>
        <Services />
        <Statement />
        <Work />
        <Process />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
