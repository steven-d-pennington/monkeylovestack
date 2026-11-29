import Image from "next/image";
import { notFound } from "next/navigation";
import { Mark } from "@/components/brand/Mark";
import { DraftNotice } from "@/components/DraftNotice";
import { ProjectFormPreview } from "@/components/ProjectFormPreview";
import { WorkShot } from "@/components/WorkShot";
import { prelaunchOnly, site, work } from "@/lib/site";

// Direction B, "Workshop": the work leads, the heart is a signature.
export default function DirectionB() {
  if (!prelaunchOnly) notFound();
  // The first project with a real picture opens the page; the showcase repeats it in order.
  const heroItem = work.find((item) => item.image);
  return (
    <div data-direction="b" className="flex-1">
      <DraftNotice name="Workshop" />

      <header className="border-b border-line">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-3">
          <Mark className="text-xl sm:text-2xl" />
          <nav className="flex items-center gap-5 text-sm font-semibold">
            <a
              href="#work"
              className="hidden min-h-11 items-center sm:inline-flex"
            >
              Work
            </a>
            <a
              href="#services"
              className="hidden min-h-11 items-center sm:inline-flex"
            >
              Services
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-11 items-center rounded-token bg-accent px-4 text-on-accent"
            >
              Start a project
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="mx-auto grid w-full max-w-6xl items-center gap-10 px-5 pb-10 pt-12 sm:pt-20 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
          <div className="min-w-0">
            <h1 className="max-w-3xl font-display text-4xl font-bold leading-[1.1] tracking-tight sm:text-6xl">
              {site.tagline}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
              {site.intro}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href="#contact"
                className="inline-flex min-h-12 items-center rounded-token bg-accent px-6 text-lg font-semibold text-on-accent"
              >
                {site.contact.heading}
              </a>
              <a
                href="#work"
                className="inline-flex min-h-11 items-center font-semibold underline"
              >
                See the work
              </a>
            </div>
          </div>
          {heroItem ? (
            <div className="min-w-0">
              <WorkShot item={heroItem} priority />
            </div>
          ) : null}
        </section>

        <section
          id="work"
          aria-labelledby="work-heading"
          className="mx-auto w-full max-w-6xl px-5 py-10"
        >
          <h2
            id="work-heading"
            className="text-sm font-bold uppercase tracking-widest text-muted"
          >
            Recent work
          </h2>
          <ol className="mt-6 grid gap-14">
            {work.map((item, index) => (
              <li
                key={item.slug}
                className="grid items-center gap-6 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] md:gap-10"
              >
                <div className={`min-w-0 ${index % 2 ? "md:order-2" : ""}`}>
                  <WorkShot item={item} />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-accent">
                    {item.kind}
                  </p>
                  <h3 className="mt-1 font-display text-3xl font-bold break-words">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-lg leading-relaxed text-muted">
                    {item.blurb}
                  </p>
                  {item.url ? (
                    <a
                      href={item.url}
                      className="mt-3 inline-flex min-h-11 items-center font-semibold underline"
                    >
                      Visit {item.address}
                    </a>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section
          id="services"
          aria-labelledby="services-heading"
          className="mt-10 bg-surface py-16"
        >
          <div className="mx-auto w-full max-w-6xl px-5">
            <h2
              id="services-heading"
              className="font-display text-3xl font-bold sm:text-4xl"
            >
              What I build
            </h2>
            <ul className="mt-8 grid gap-8 md:grid-cols-3">
              {site.offers.map((offer, index) => (
                <li
                  key={offer.title}
                  className="min-w-0 border-t-2 border-ink pt-4"
                >
                  <p className="text-sm font-semibold text-muted">
                    0{index + 1}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold">
                    {offer.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-muted">
                    {offer.body}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mx-auto grid w-full max-w-6xl gap-12 px-5 py-16 md:grid-cols-2">
          <div className="min-w-0">
            <div className="flex items-end gap-4">
              <Image
                src="/brand/stack-wave.webp"
                alt="Stack the monkey, waving"
                width={567}
                height={800}
                className="h-auto w-16"
              />
              <h2 className="font-display text-3xl font-bold">
                {site.about.heading}
              </h2>
            </div>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              {site.about.body}
            </p>
          </div>
          <div id="contact" className="min-w-0">
            <h2 className="font-display text-3xl font-bold">
              {site.contact.heading}
            </h2>
            <p className="mt-2 text-muted">{site.contact.body}</p>
            <div className="mt-6">
              <ProjectFormPreview idPrefix="b" />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line py-8">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-5">
          <Mark className="text-lg" />
          <p className="text-sm text-muted">Steven Pennington</p>
        </div>
      </footer>
    </div>
  );
}
