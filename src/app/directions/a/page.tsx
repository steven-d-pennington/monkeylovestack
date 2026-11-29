import Image from "next/image";
import { notFound } from "next/navigation";
import { Heart } from "@/components/brand/Heart";
import { Mark } from "@/components/brand/Mark";
import { DraftNotice } from "@/components/DraftNotice";
import { ProjectFormPreview } from "@/components/ProjectFormPreview";
import { WorkShot } from "@/components/WorkShot";
import { prelaunchOnly, site, work } from "@/lib/site";

// Direction A, "Clubhouse": warm and playful. Stack waves you in.
export default function DirectionA() {
  if (!prelaunchOnly) notFound();
  return (
    <div data-direction="a" className="flex-1">
      <DraftNotice name="Clubhouse" />

      <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-4">
        <Mark className="text-2xl sm:text-3xl" />
        <a
          href="#contact"
          className="hidden min-h-11 items-center rounded-token bg-accent px-5 font-semibold text-on-accent sm:inline-flex"
        >
          Say hello
        </a>
      </header>

      <main>
        <section className="mx-auto grid w-full max-w-6xl items-center gap-8 px-5 pb-12 pt-6 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:pb-20">
          <div className="min-w-0">
            <p className="inline-flex items-center gap-2 rounded-token bg-surface px-4 py-2 font-display text-lg text-muted">
              <Heart className="h-5 w-auto" />
              Hi there, I&apos;m Stack. Steven builds the websites.
            </p>
            <h1 className="mt-6 font-display text-4xl font-semibold leading-tight text-navy sm:text-6xl">
              {site.tagline}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-muted sm:text-xl">{site.intro}</p>
            <a
              href="#contact"
              className="mt-8 inline-flex min-h-12 items-center rounded-token bg-accent px-7 font-display text-lg font-semibold text-on-accent"
            >
              {site.contact.heading}
            </a>
          </div>
          <div className="relative mx-auto w-full max-w-sm min-w-0">
            <div className="absolute inset-x-6 bottom-0 top-10 rounded-[45%] bg-surface" aria-hidden="true" />
            <Image
              src="/brand/stack-wave.webp"
              alt="Stack the monkey, waving"
              width={567}
              height={800}
              priority
              className="relative mx-auto h-auto w-3/4"
            />
          </div>
        </section>

        <section className="bg-surface py-14">
          <div className="mx-auto w-full max-w-6xl px-5">
            <h2 className="font-display text-3xl font-semibold text-navy sm:text-4xl">Things I&apos;ve built</h2>
            <p className="mt-2 text-lg text-muted">From a family shop to an app people pay for.</p>
            <ul className="mt-8 grid gap-6 md:grid-cols-2">
              {work.map((item, index) => (
                <li key={item.slug} className="min-w-0 rounded-token border-2 border-line bg-canvas p-4">
                  <WorkShot item={item} priority={index === 0} />
                  <p className="mt-4 text-sm font-bold uppercase tracking-wide text-accent">{item.kind}</p>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-navy break-words">{item.title}</h3>
                  <p className="mt-1 leading-relaxed text-muted">{item.blurb}</p>
                  {item.url ? (
                    <a href={item.url} className="mt-2 inline-flex min-h-11 items-center font-semibold underline">
                      Visit {item.address}
                    </a>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-5 py-14">
          <h2 className="font-display text-3xl font-semibold text-navy sm:text-4xl">What I can do for you</h2>
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {site.offers.map((offer) => (
              <li key={offer.title} className="min-w-0 rounded-token bg-surface p-6">
                <Heart className="h-9 w-auto" />
                <h3 className="mt-3 font-display text-2xl font-semibold text-navy">{offer.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{offer.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mx-auto grid w-full max-w-6xl gap-10 px-5 pb-16 md:grid-cols-2">
          <div className="min-w-0">
            <h2 className="font-display text-3xl font-semibold text-navy">{site.about.heading}</h2>
            <p className="mt-3 text-lg leading-relaxed text-muted">{site.about.body}</p>
          </div>
          <div id="contact" className="min-w-0 rounded-token border-2 border-line bg-surface p-6">
            <h2 className="font-display text-3xl font-semibold text-navy">{site.contact.heading}</h2>
            <p className="mt-2 text-muted">{site.contact.body}</p>
            <div className="mt-5">
              <ProjectFormPreview idPrefix="a" />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line py-8">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-5">
          <Mark className="text-xl" />
          <p className="text-sm text-muted">Steven Pennington</p>
        </div>
      </footer>
    </div>
  );
}
