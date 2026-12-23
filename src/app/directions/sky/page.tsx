import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { MockupPage } from "@/components/system/Page";
import { copy, HeroButtons, Promises } from "@/components/system/Sections";
import { launched } from "@/lib/site";

export const metadata: Metadata = { title: "Mockup 1: Hello Stack" };

// Mockup 1, "Hello Stack": banner D carried onto the site. Sky, clouds, a small waving Stack.
export default function Sky() {
  if (launched) notFound();
  const hero = copy.heroes.sky;
  return (
    <MockupPage
      theme="sky"
      hero={
        <section className="ds-hero relative overflow-clip">
          <div aria-hidden="true">
            <span className="ds-cloud ds-drift left-[6%] top-[18%] hidden h-10 w-36 md:block" />
            <span className="ds-cloud ds-drift right-[12%] top-[12%] h-8 w-28 [animation-duration:55s]" />
            <span className="ds-cloud -bottom-3 left-[-4%] h-16 w-72" />
            <span className="ds-cloud -bottom-4 right-[-6%] h-20 w-96" />
          </div>
          <div className="ds-container relative grid items-end gap-8 pt-14 md:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] md:pt-20">
            <div className="pb-14 md:pb-24">
              <p className="ds-chip ds-rise">{copy.kicker}</p>
              <h1 className="ds-display ds-rise ds-rise-2 mt-6">{hero.title}</h1>
              <p className="ds-lead ds-rise ds-rise-3 mt-6 max-w-xl">{hero.lead}</p>
              <div className="ds-rise ds-rise-3 mt-8">
                <HeroButtons />
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-[19rem] md:max-w-[21rem]">
              <p className="ds-speech ds-rise absolute -left-2 top-0 z-10 max-w-[13rem] text-base md:-left-16">
                {hero.bubble}
              </p>
              <Image
                src="/brand/stack-wave.webp"
                alt="Stack the monkey waving hello"
                width={800}
                height={587}
                priority
                className="relative mt-24 w-full"
              />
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
