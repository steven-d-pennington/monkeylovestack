import { Heart } from "@/components/brand/Heart";
import { Mark } from "@/components/brand/Mark";
import { ServiceIcon } from "@/components/brand/ServiceIcon";
import { Stack3D } from "@/components/brand/Stack3D";
import { DraftNotice } from "@/components/DraftNotice";
import { Placeholder } from "@/components/Placeholder";
import { ProjectFormPreview } from "@/components/ProjectFormPreview";
import { WorkFocus } from "@/components/WorkFocus";
import { WorkShot } from "@/components/WorkShot";
import { pageMetadata } from "@/lib/seo";
import { prelaunchOnly, site, work } from "@/lib/site";

export const metadata = pageMetadata({ path: "/" });

const SERVICE_ICONS = ["web", "app", "ai"] as const;

// The home page: the "Clubhouse" look Steven picked on 2026-11-29 (D-005).
export default function Home() {
  return (
    <div className="flex-1">
      <div className="scroll-progress" aria-hidden="true" />
      {prelaunchOnly ? <DraftNotice /> : null}

      <header className="site-header sticky top-0 z-40">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-3">
          <a href="#top" className="inline-flex min-h-11 items-center">
            <Mark className="text-2xl sm:text-3xl" />
          </a>
          <nav aria-label="Main" className="flex items-center gap-1 sm:gap-2">
            <a href="#work" className="nav-link hidden md:inline-flex">
              Work
            </a>
            <a href="#services" className="nav-link hidden md:inline-flex">
              Services
            </a>
            <a href="#about" className="nav-link hidden md:inline-flex">
              About
            </a>
            <a href="#contact" className="btn btn-primary ml-2">
              Say hello
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="hero relative overflow-clip">
          <div className="hero-glow" aria-hidden="true">
            <div className="hero-blob hero-blob-a" />
            <div className="hero-blob hero-blob-b" />
          </div>
          <div className="mx-auto grid w-full max-w-6xl items-center gap-6 px-5 pb-16 pt-8 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:pb-24 md:pt-14">
            <div className="hero-copy min-w-0">
              <p className="intro-in inline-flex items-center gap-2 rounded-full bg-surface px-4 py-2 font-display text-base text-muted shadow-soft">
                <Heart className="h-5 w-auto" />
                {site.heroKicker}
              </p>
              <h1 className="intro-in intro-delay-1 mt-6 font-display text-[2.6rem] font-semibold leading-[1.08] text-balance text-navy sm:text-6xl lg:text-[3.5rem] xl:text-[3.75rem]">
                <Tagline />
              </h1>
              <p className="intro-in intro-delay-2 mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
                {site.intro}
              </p>
              <div className="intro-in intro-delay-3 mt-8 flex flex-wrap items-center gap-3">
                <a href="#contact" className="btn btn-primary btn-lg w-full sm:w-auto">
                  {site.contact.heading}
                </a>
                <a href="#work" className="btn btn-quiet btn-lg w-full sm:w-auto">
                  See the work
                </a>
              </div>
            </div>

            <div className="hero-stack relative mx-auto w-full max-w-[17rem] min-w-0 sm:max-w-sm md:max-w-md">
              <div className="stack-glow" aria-hidden="true" />
              <div className="stack-shadow" aria-hidden="true" />
              <p className="speech" aria-hidden="true">
                {site.stackGreeting}
              </p>
              <Stack3D className="aspect-[4/5] w-full" />
            </div>
          </div>
        </section>

        {/* Statement */}
        <section aria-label="Range" className="px-5 py-16 sm:py-24">
          <p className="statement reveal mx-auto max-w-4xl text-center font-display text-3xl font-semibold leading-snug text-navy sm:text-5xl">
            <Range />
          </p>
        </section>

        {/* Work */}
        <section id="work" aria-labelledby="work-heading" className="work" style={{ "--count": work.length } as React.CSSProperties}>
          <WorkFocus sectionId="work" />
          <div className="work-pin">
            <div className="mx-auto w-full max-w-6xl px-5">
              <p className="eyebrow reveal">Recent work</p>
              <h2 id="work-heading" className="reveal mt-2 font-display text-4xl font-semibold text-navy sm:text-5xl">
                Things I&apos;ve built
              </h2>
              <p className="reveal mt-3 max-w-xl text-lg text-muted">
                From a family shop to an app people pay for.
              </p>
            </div>
            <ol className="work-track">
              {work.map((item, index) => (
                <li key={item.slug} className="work-card reveal">
                  <WorkShot item={item} priority={index === 0} />
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="mt-5 text-sm font-bold uppercase tracking-wide text-accent">{item.kind}</p>
                    <p className="font-display text-sm text-muted" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")} / {String(work.length).padStart(2, "0")}
                    </p>
                  </div>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-navy break-words sm:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-muted">{item.blurb}</p>
                  {item.url ? (
                    <a href={item.url} className="link-arrow mt-2">
                      Visit {item.address}
                    </a>
                  ) : null}
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Services */}
        <section id="services" aria-labelledby="services-heading" className="bg-sand py-20 sm:py-28">
          <div className="mx-auto w-full max-w-6xl px-5">
            <p className="eyebrow reveal">Services</p>
            <h2 id="services-heading" className="reveal mt-2 font-display text-4xl font-semibold text-navy sm:text-5xl">
              What I can do for you
            </h2>
            <ul className="mt-10 grid gap-5 md:grid-cols-3">
              {site.offers.map((offer, index) => (
                <li
                  key={offer.title}
                  className="service-card reveal min-w-0"
                  style={{ "--i": index } as React.CSSProperties}
                >
                  <span className="service-heart">
                    <ServiceIcon kind={SERVICE_ICONS[index] ?? "web"} className="h-14 w-auto" />
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-semibold text-navy">{offer.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{offer.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* About and contact */}
        <section className="mx-auto grid w-full max-w-6xl gap-12 px-5 py-20 sm:py-28 md:grid-cols-2">
          <div id="about" className="reveal min-w-0">
            <p className="eyebrow">About</p>
            <h2 className="mt-2 font-display text-4xl font-semibold text-navy sm:text-5xl">{site.about.heading}</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">{site.about.body}</p>
            <div className="about-photo mt-8 max-w-sm">
              <Placeholder label="[Photo of Steven: Steven to supply]" ratio="4 / 3" />
            </div>
          </div>
          <div id="contact" className="contact-card reveal min-w-0">
            <h2 className="font-display text-3xl font-semibold text-navy sm:text-4xl">{site.contact.heading}</h2>
            <p className="mt-2 text-muted">{site.contact.body}</p>
            <div className="mt-6">
              <ProjectFormPreview idPrefix="home" />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line bg-surface py-12">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-8 px-5 text-center md:grid-cols-3 md:text-left">
          <div className="flex justify-center md:justify-start">
            <Mark layout="stacked" drawHeart className="text-4xl" />
          </div>
          <nav aria-label="Footer" className="flex flex-wrap justify-center gap-1">
            <a href="#work" className="nav-link inline-flex">Work</a>
            <a href="#services" className="nav-link inline-flex">Services</a>
            <a href="#about" className="nav-link inline-flex">About</a>
          </nav>
          <div className="flex flex-col items-center gap-2 md:items-end">
            <a href="#contact" className="btn btn-primary">Say hello</a>
            <a href={site.contact.callUrl} className="link-arrow text-sm">{site.contact.callLabel}</a>
          </div>
          <p className="text-sm text-muted md:col-span-3 md:text-center">Websites and apps by Steven Pennington.</p>
        </div>
      </footer>
    </div>
  );
}

/** The tagline with its key words underlined by a hand-drawn stroke. */
function Tagline() {
  const [before, after] = site.tagline.split(site.taglineHighlight);
  if (after === undefined) return <>{site.tagline}</>;
  return (
    <>
      {before}
      <span className="scribble">
        {site.taglineHighlight}
        <svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true">
          <path d="M4 14 C 60 4, 120 4, 170 10 S 260 16, 296 6" />
        </svg>
      </span>
      {after}
    </>
  );
}

/** The range line, with its marked phrases highlighted as the line scrolls in. */
function Range() {
  const { text, marks } = site.range;
  const pattern = new RegExp(`(${marks.map((mark) => mark.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`);
  return (
    <>
      {text.split(pattern).map((part, index) =>
        marks.includes(part) ? (
          <mark key={index} className={`marker marker-${marks.indexOf(part) + 1}`}>
            {part}
          </mark>
        ) : (
          part
        ),
      )}
    </>
  );
}
