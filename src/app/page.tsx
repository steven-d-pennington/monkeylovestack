import Image from "next/image";
import { ExampleBooking, ExampleStore } from "@/components/system/ExampleLayouts";
import { ThemedPage } from "@/components/system/Page";
import { HeroButtons, Promises } from "@/components/system/Sections";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({ path: "/" });

// The home page: "Calling card", picked by Steven on 2026-12-23 (D-009). It carries the
// newsletter's calling card (banner E) onto the site: white, a crisp navy outline, the original logo.
export default function Home() {
  return (
    <ThemedPage
      theme="card"
      hero={
        <section className="ds-hero relative overflow-clip">
          <div className="ds-container grid items-center gap-12 py-14 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:py-24">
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
            <div className="ds-rise ds-rise-2">
              <div className="relative pb-12 pr-6">
                <ExampleStore />
                <div className="ds-float absolute bottom-0 right-0">
                  <ExampleBooking />
                </div>
              </div>
              <p className="mt-3 text-sm text-muted">Example layouts, not real clients.</p>
            </div>
          </div>
        </section>
      }
      between={
        <div className="border-y-2 border-[var(--t-outline)] py-6">
          <div className="ds-container">
            <Promises />
          </div>
        </div>
      }
    />
  );
}
