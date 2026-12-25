import Image from "next/image";
import { site } from "@/lib/site";
import { Background } from "./Background";
import { Depth } from "./Depth";
import { ExampleBooking, ExampleStore } from "./ExampleLayouts";
import { Ideas } from "./Ideas";
import {
  About,
  Contact,
  Footer,
  Multiplied,
  Header,
  HeroButtons,
  Principles,
  Process,
  Promises,
  Services,
  Statement,
  Work,
} from "./Sections";

/**
 * The Calling card home page (D-009) in its round 4 form (D-011): the particle cloud
 * behind the hero, floating cards that lean with the mouse, and the sticky services story.
 */
export function HomeView() {
  return (
    <div data-theme="card" className="flex-1">
      <Header />
      <main id="top">
        <section className="ds-hero relative overflow-clip">
          <Background />
          <Depth />
          <div className="ds-glow ds-glow-a" aria-hidden="true" />
          <div className="ds-container relative grid items-center gap-12 py-14 md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] md:py-24">
            <div className="ds-hero-copy">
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
              <div className="ds-tilt">
                <div className="ds-mouse-tilt relative pb-12 pr-6">
                  <ExampleStore />
                  <div className="ds-tilt-float absolute bottom-0 right-0">
                    <div className="ds-float">
                      <ExampleBooking />
                    </div>
                  </div>
                </div>
              </div>
              <p className="mt-3 text-sm text-muted">Example layouts, not real clients.</p>
            </div>
          </div>
        </section>
        <div className="ds-after-hero">
          <div className="border-y-2 border-[var(--t-outline)] py-6">
            <div className="ds-container">
              <Promises />
            </div>
          </div>
          <Services layout="story" />
          <Ideas />
          <Statement />
          <Work />
          <Multiplied />
          <Process />
          <Principles />
          <About />
          <Contact />
        </div>
      </main>
      <Footer />
    </div>
  );
}
