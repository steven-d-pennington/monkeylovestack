import { notFound } from "next/navigation";
import { Heart } from "@/components/brand/Heart";
import { Mark } from "@/components/brand/Mark";
import { DraftNotice } from "@/components/DraftNotice";
import { ProjectFormPreview } from "@/components/ProjectFormPreview";
import { WorkShot } from "@/components/WorkShot";
import { prelaunchOnly, site, work } from "@/lib/site";

// Direction C, "Blueprint": deep navy, crisp type, circuit lines tie the work together.
export default function DirectionC() {
  if (!prelaunchOnly) notFound();
  return (
    <div data-direction="c" className="flex-1">
      <DraftNotice name="Blueprint" />

      <header className="border-b border-line">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-3">
          <Mark onDark className="text-xl sm:text-2xl" />
          <a
            href="#contact"
            className="inline-flex min-h-11 items-center rounded-token border border-accent px-4 text-sm font-semibold text-accent"
          >
            Start a project
          </a>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden">
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 top-6 hidden h-[28rem] w-[28rem] opacity-60 md:block"
            viewBox="0 0 400 400"
            fill="none"
            stroke="var(--t-glow)"
            strokeWidth="1.5"
          >
            <path d="M0 120 H140 L200 180 V400" />
            <path d="M200 180 L260 120 H400" />
            <path d="M40 240 H120 L200 320" />
            <circle cx="140" cy="120" r="5" />
            <circle cx="260" cy="120" r="5" />
            <circle cx="120" cy="240" r="5" />
          </svg>
          <div className="relative mx-auto w-full max-w-6xl px-5 pb-16 pt-14 sm:pt-24">
            <Heart className="h-14 w-auto" />
            <h1 className="mt-6 max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
              {site.tagline}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{site.intro}</p>
            <a
              href="#contact"
              className="mt-8 inline-flex min-h-12 items-center rounded-token bg-accent px-6 text-lg font-semibold text-on-accent"
            >
              {site.contact.heading}
            </a>
          </div>
        </section>

        <section aria-labelledby="c-work" className="border-y border-line bg-surface py-16">
          <div className="mx-auto w-full max-w-6xl px-5">
            <h2 id="c-work" className="font-display text-3xl font-bold sm:text-4xl">
              Work, from small to very large
            </h2>
            <ol className="relative mt-10 grid gap-10 border-l-2 border-glow pl-6 md:pl-10">
              {work.map((item, index) => (
                <li key={item.slug} className="relative grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[2.15rem] top-2 size-4 rounded-full border-2 border-glow bg-canvas md:-left-[3.15rem]"
                  />
                  <div className="min-w-0">
                    <p className="font-display text-sm uppercase tracking-widest text-accent">{item.kind}</p>
                    <h3 className="mt-2 font-display text-2xl font-bold break-words">{item.title}</h3>
                    <p className="mt-2 leading-relaxed text-muted">{item.blurb}</p>
                    {item.url ? (
                      <a href={item.url} className="mt-2 inline-flex min-h-11 items-center font-semibold text-accent underline">
                        Visit {item.address}
                      </a>
                    ) : null}
                  </div>
                  <div className="min-w-0">
                    <WorkShot item={item} priority={index === 0} />
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-5 py-16">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">Services</h2>
          <ul className="mt-8 grid gap-px overflow-hidden rounded-token border border-line bg-line md:grid-cols-3">
            {site.offers.map((offer) => (
              <li key={offer.title} className="min-w-0 bg-canvas p-6">
                <h3 className="font-display text-xl font-bold text-accent">{offer.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{offer.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mx-auto grid w-full max-w-6xl gap-12 px-5 pb-20 md:grid-cols-2">
          <div className="min-w-0">
            <h2 className="font-display text-3xl font-bold">{site.about.heading}</h2>
            <p className="mt-3 text-lg leading-relaxed text-muted">{site.about.body}</p>
          </div>
          <div id="contact" className="min-w-0 rounded-token border border-line bg-surface p-6">
            <h2 className="font-display text-3xl font-bold">{site.contact.heading}</h2>
            <p className="mt-2 text-muted">{site.contact.body}</p>
            <div className="mt-5">
              <ProjectFormPreview idPrefix="c" />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line py-8">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-5">
          <Mark onDark className="text-lg" />
          <p className="text-sm text-muted">Steven Pennington</p>
        </div>
      </footer>
    </div>
  );
}
