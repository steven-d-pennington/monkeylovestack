import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { MockupPage } from "@/components/system/Page";
import { copy, HeroButtons, Promises } from "@/components/system/Sections";
import { launched } from "@/lib/site";

export const metadata: Metadata = { title: "Mockup 3: Calling card" };

/** A made-up example layout, drawn with blocks, so nobody mistakes it for a real client. */
function ExampleStore() {
  return (
    <figure
      role="img"
      aria-label="Illustration: an example online store layout, with a banner, product tiles and a basket button"
      className="ds-browser ds-card"
    >
      <div className="ds-browser-bar" aria-hidden="true">
        <span className="ds-browser-dot" />
        <span className="ds-browser-dot" />
        <span className="ds-browser-dot" />
        <span className="ml-2 text-xs font-bold text-muted">yourshop.com</span>
      </div>
      <div className="grid gap-3 p-4" aria-hidden="true">
        <div className="flex items-center justify-between">
          <span className="ds-block h-3 w-20" />
          <span className="ds-block ds-block-accent h-6 w-16 rounded-full" />
        </div>
        <div className="ds-block flex h-28 items-end bg-[var(--b-sky)] p-3">
          <span className="ds-block ds-block-warm h-3 w-28" />
        </div>
        <div className="grid grid-cols-3 gap-3">
          {[0, 1, 2].map((tile) => (
            <span key={tile} className="grid gap-1.5">
              <span className={`ds-block aspect-square ${tile === 1 ? "bg-[var(--b-peach)]" : ""}`} />
              <span className="ds-block h-2 w-3/4" />
              <span className="ds-block ds-block-accent h-2 w-1/3" />
            </span>
          ))}
        </div>
      </div>
    </figure>
  );
}

function ExampleBooking() {
  return (
    <figure
      role="img"
      aria-label="Illustration: an example booking page on a phone, with a calendar and a Book button"
      className="ds-card w-40 overflow-hidden rounded-[1.4rem] bg-surface p-3"
    >
      <div className="grid gap-2" aria-hidden="true">
        <span className="ds-block mx-auto h-1.5 w-10" />
        <span className="ds-block h-3 w-3/4" />
        <span className="grid grid-cols-5 gap-1">
          {Array.from({ length: 15 }, (_, day) => (
            <span key={day} className={`ds-block aspect-square ${day === 7 ? "ds-block-accent" : ""}`} />
          ))}
        </span>
        <span className="ds-block ds-block-accent h-6 rounded-full" />
      </div>
    </figure>
  );
}

// Mockup 3, "Calling card": banner E, the newsletter's pick, grown into a site.
export default function Card() {
  if (launched) notFound();
  const hero = copy.heroes.card;
  return (
    <MockupPage
      theme="card"
      hero={
        <section className="ds-hero relative overflow-clip">
          <div className="ds-container grid items-center gap-12 py-14 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:py-24">
            <div>
              <div className="ds-rise flex items-center gap-4">
                <Image src="/brand/stack-original-sm.webp" alt="" width={84} height={103} priority />
                <p className="ds-wordmark text-3xl">
                  <span className="ds-wordmark-top">Monkey</span>{" "}
                  <span className="ds-wordmark-bottom">LoveStack</span>
                </p>
              </div>
              <h1 className="ds-display ds-rise ds-rise-2 mt-8 md:!text-[4.25rem]">{hero.title}</h1>
              <p className="ds-lead ds-rise ds-rise-3 mt-6 max-w-xl">{hero.lead}</p>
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
