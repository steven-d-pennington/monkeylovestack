import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { MockupPage } from "@/components/system/Page";
import { copy, HeroButtons, Promises } from "@/components/system/Sections";
import { launched } from "@/lib/site";

export const metadata: Metadata = { title: "Mockup 4: Front porch" };

// Mockup 4, "Front porch": banner A. Forest green, warm cream, gold and a storybook serif.
export default function Porch() {
  if (launched) notFound();
  const hero = copy.heroes.porch;
  return (
    <MockupPage
      theme="porch"
      servicesLayout="rows"
      hero={
        <section className="ds-hero ds-on-hero relative overflow-clip">
          <div className="ds-porch-glow" aria-hidden="true" />
          <div className="ds-container relative grid items-center gap-10 py-16 md:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] md:py-28">
            <div>
              <p className="ds-eyebrow ds-rise !text-[var(--b-gold)]">{copy.kicker}</p>
              <h1 className="ds-display ds-rise ds-rise-2 mt-5">{hero.title}</h1>
              <p className="ds-lead ds-rise ds-rise-3 mt-6 max-w-xl">{hero.lead}</p>
              <div className="ds-rise ds-rise-3 mt-9">
                <HeroButtons />
              </div>
            </div>
            <div className="ds-rise mx-auto">
              <div className="ds-porch-badge flex size-56 items-center justify-center rounded-full md:size-64">
                <Image src="/brand/stack-original-sm.webp" alt="Stack the monkey hugging the circuit cloud" width={140} height={171} priority />
              </div>
            </div>
          </div>
        </section>
      }
      between={
        <div className="border-b border-line bg-surface py-6">
          <div className="ds-container">
            <Promises />
          </div>
        </div>
      }
    />
  );
}
