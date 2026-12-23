import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { MockupPage } from "@/components/system/Page";
import { copy, HeroButtons, Promises } from "@/components/system/Sections";
import { launched } from "@/lib/site";

export const metadata: Metadata = { title: "Mockup 2: Poster" };

const TICKER = ["Websites", "Online stores", "Bookings", "Menus", "Web apps", "AI help"];

// Mockup 2, "Poster": banner C. Sunshine yellow, big navy type, sticker shadows.
export default function Poster() {
  if (launched) notFound();
  const hero = copy.heroes.poster;
  return (
    <MockupPage
      theme="poster"
      servicesLayout="rows"
      hero={
        <section className="ds-hero relative overflow-clip border-b-2 border-line">
          <div className="ds-container grid items-center gap-10 py-16 md:grid-cols-[minmax(0,1.4fr)_minmax(0,0.6fr)] md:py-24">
            <div>
              <p className="ds-chip ds-rise">{copy.kicker}</p>
              <h1 className="ds-display ds-rise ds-rise-2 mt-6 md:!text-[5.5rem]">{hero.title}</h1>
              <p className="ds-lead ds-rise ds-rise-3 mt-6 max-w-xl">{hero.lead}</p>
              <div className="ds-rise ds-rise-3 mt-8">
                <HeroButtons />
              </div>
            </div>
            <div className="ds-rise mx-auto">
              <div className="ds-card ds-float flex size-56 rotate-[-4deg] items-center justify-center rounded-full md:size-64">
                <Image src="/brand/stack-original-sm.webp" alt="Stack the monkey hugging the circuit cloud" width={150} height={184} priority />
              </div>
            </div>
          </div>
        </section>
      }
      between={
        <>
          <div className="overflow-clip border-b-2 border-line bg-navy py-4 text-[var(--b-sun)]" aria-hidden="true">
            <div className="ds-ticker flex w-max gap-10 font-display text-2xl font-bold">
              {[...TICKER, ...TICKER, ...TICKER].map((word, index) => (
                <span key={index} className="flex items-center gap-10">
                  {word}
                  <span className="text-[var(--b-heart-red)]">♥</span>
                </span>
              ))}
            </div>
          </div>
          <div className="border-b-2 border-line bg-surface py-6">
            <div className="ds-container">
              <Promises />
            </div>
          </div>
        </>
      }
    />
  );
}
