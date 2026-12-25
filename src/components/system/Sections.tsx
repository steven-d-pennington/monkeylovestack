import Link from "next/link";
import { DraftNotice } from "@/components/DraftNotice";
import { WorkShot } from "@/components/WorkShot";
import { prelaunchOnly, site, work } from "@/lib/site";
import copy from "../../../content/home.json";
import Image from "next/image";
import type { CSSProperties } from "react";
import { Icon } from "./Icon";
import { Spotlight } from "./Spotlight";
import { StoryScreen } from "./ExampleLayouts";
import { ContactForm } from "./ContactForm";
import { Logo } from "./Logo";

/**
 * The home page sections of design system v1. Every section reads its colors
 * from the theme on the page wrapper, so the four mockups share one set of
 * parts and differ only in hero, theme and a few layout switches.
 */

export { copy };

export function Header() {
  return (
    <>
      {prelaunchOnly ? <DraftNotice /> : null}
      <div className="ds-progress" aria-hidden="true" />
      <header className="ds-header">
        <div className="ds-container flex items-center justify-between gap-4 py-2.5">
          <Link href="/" className="inline-flex min-h-11 items-center">
            <Logo size="sm" />
          </Link>
          <nav aria-label="Main" className="flex items-center gap-1">
            <Link href="/#services" className="ds-nav-link hidden md:inline-flex">
              What I build
            </Link>
            <Link href="/#ideas" className="ds-nav-link hidden md:inline-flex">
              Ideas
            </Link>
            <Link href="/work" className="ds-nav-link hidden md:inline-flex">
              Work
            </Link>
            <Link href="/#how" className="ds-nav-link hidden md:inline-flex">
              How it works
            </Link>
            <Link href="/#contact" className="ds-btn ds-btn-primary ds-btn-sm ml-2">
              Say hello
            </Link>
          </nav>
        </div>
      </header>
    </>
  );
}

export function HeroButtons() {
  return (
    <div className="flex flex-wrap gap-3">
      <a href="#contact" className="ds-btn ds-btn-primary">
        {copy.primaryCta}
      </a>
      <a href="#work" className="ds-btn ds-btn-secondary">
        {copy.secondaryCta}
      </a>
    </div>
  );
}

export function Promises({ className = "" }: { className?: string }) {
  return (
    <ul
      className={`grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 ${className}`}
    >
      {copy.promises.map((item) => (
        <li key={item.text} className="flex items-center gap-3 font-bold">
          <span className="ds-icon-tile size-10 shrink-0">
            <Icon name={item.icon} className="size-5" />
          </span>
          {item.text}
        </li>
      ))}
    </ul>
  );
}

const STORY_SCREENS = ["site", "store", "calendar", "flow"];

export function Services({
  layout = "grid",
}: {
  layout?: "grid" | "rows" | "story";
}) {
  if (layout === "story") return <ServicesStory />;
  return (
    <section id="services" className="py-14 md:py-20">
      <div className="ds-container">
        <div className="max-w-2xl">
          <p className="ds-eyebrow">Services</p>
          <h2 className="ds-h2 mt-3">{copy.servicesHeading}</h2>
          <p className="ds-lead mt-4">{copy.servicesLead}</p>
        </div>
        {layout === "grid" ? (
          <Spotlight className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {site.offers.map((service) => (
              <li
                key={service.title}
                className="ds-card ds-card-lift ds-spot ds-reveal p-6"
              >
                <span className="ds-icon-tile">
                  <Icon name={service.icon} />
                </span>
                <h3 className="ds-h3 mt-5">{service.title}</h3>
                <p className="ds-body mt-2">{service.body}</p>
              </li>
            ))}
          </Spotlight>
        ) : (
          <ul className="mt-8 grid border-t-2 border-line">
            {site.offers.map((service, index) => (
              <li
                key={service.title}
                className="ds-reveal grid gap-3 border-b-2 border-line py-7 md:grid-cols-[4rem_minmax(0,1fr)_minmax(0,1.4fr)] md:items-baseline"
              >
                <span className="font-display text-lg font-semibold text-muted">
                  0{index + 1}
                </span>
                <h3 className="ds-h2 !text-3xl">{service.title}</h3>
                <p className="ds-body text-lg">{service.body}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

export function Process({ tone = "sand" }: { tone?: "sand" | "plain" }) {
  return (
    <section
      id="how"
      className={`py-14 md:py-20 ${tone === "sand" ? "bg-sand" : ""}`}
    >
      <div className="ds-container">
        <p className="ds-eyebrow">The process</p>
        <h2 className="ds-h2 mt-3">{copy.processHeading}</h2>
        <ol className="ds-steps relative mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          <span className="ds-steps-line hidden lg:block" aria-hidden="true" />
          {copy.process.map((step, index) => (
            <li key={step.title} className="ds-card ds-reveal relative p-6">
              <span className="ds-num">{index + 1}</span>
              <h3 className="ds-h3 mt-5">{step.title}</h3>
              <p className="ds-body mt-2">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Work() {
  return (
    <section id="work" className="py-14 md:py-20">
      <div className="ds-container">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="ds-eyebrow">Work</p>
            <h2 className="ds-h2 mt-3">{copy.workHeading}</h2>
            <p className="ds-lead mt-4">{copy.workLead}</p>
          </div>
        </div>
        <ul className="mt-8 grid gap-8 md:grid-cols-2">
          {work.map((item) => (
            <li key={item.slug} className="ds-clip">
              <WorkShot item={item} />
              <div className="mt-4">
                <p className="text-sm font-bold uppercase tracking-wide text-muted">
                  {item.kind}
                </p>
                <h3 className="ds-h3 mt-1">{item.title}</h3>
                <p className="ds-body mt-1">{item.blurb}</p>
                <div className="flex flex-wrap gap-x-6">
                  {item.pending ? null : (
                    <Link href={`/work/${item.slug}`} className="ds-link">
                      How I built it
                      <span className="sr-only"> ({item.title})</span>
                    </Link>
                  )}
                  {item.url ? (
                    <a href={item.url} className="ds-link">
                      Visit {item.address}
                      <span className="sr-only"> ({item.title})</span>
                    </a>
                  ) : null}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="py-14 md:py-20">
      <div className="ds-container grid items-center gap-10 md:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)]">
        <div>
          <p className="ds-eyebrow">About</p>
          <h2 className="ds-h2 mt-3">{site.about.heading}</h2>
          <p className="ds-lead mt-5">{site.about.body}</p>
        </div>
        <Image
          src="/brand/stack-wave.webp"
          alt="Stack the monkey waving hello"
          width={800}
          height={587}
          sizes="(min-width: 768px) 24rem, 80vw"
          className="mx-auto w-full max-w-xs"
        />
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="py-14 md:py-20">
      <div className="ds-container">
        <div className="ds-card grid gap-10 p-6 md:p-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div>
            <p className="ds-eyebrow">Contact</p>
            <h2 className="ds-h2 mt-3">{site.contact.heading}</h2>
            <p className="ds-lead mt-4 max-w-xl">{site.contact.body}</p>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="ds-footer overflow-clip">
      <div className="ds-container flex flex-wrap items-center justify-between gap-6 py-12">
        <div>
          <Logo light />
          <p className="ds-footer-muted mt-3">{copy.footerLine}</p>
        </div>
        <div className="flex flex-wrap gap-x-6">
          <Link href="/#contact">Contact</Link>
          <Link href="/work">Work</Link>
          <a href="https://arcade.monkeylovestack.com">Monkey Arcade</a>
        </div>
      </div>
      <p className="ds-giant -mb-[0.12em] px-4" aria-hidden="true">
        Monkey LoveStack
      </p>
    </footer>
  );
}

/** One big sentence whose words fill in as it crosses the screen, then three numbers that count up. */
export function Statement() {
  const words = copy.statement.split(" ");
  const span = 70 / words.length;
  return (
    <section className="py-14 md:py-20">
      <div className="ds-container">
        <div className="ds-statement-wrap">
          <p className="ds-statement max-w-5xl">
            {words.map((word, index) => (
              <span
                key={index}
                className="ds-word"
                style={{
                  animationRange: `cover ${10 + index * span}% cover ${10 + (index + 1) * span + 6}%`,
                }}
              >
                {word}{" "}
              </span>
            ))}
          </p>
        </div>
        <ul className="mt-10 grid gap-8 border-t-2 border-[var(--t-outline)] pt-10 md:grid-cols-3">
          {copy.stats.map((stat) => (
            <li key={stat.label}>
              {"value" in stat && stat.value ? (
                <>
                  <span
                    className="ds-count ds-count-up block"
                    style={{ "--to": stat.value } as CSSProperties}
                    aria-hidden="true"
                  />
                  <span className="sr-only">{stat.value} </span>
                </>
              ) : (
                <span className="ds-callout block">{stat.title}</span>
              )}
              <span className="ds-body mt-3 block text-lg">{stat.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Services as a sticky story: the list scrolls, the screen beside it changes with each service. */
function ServicesStory() {
  return (
    <section id="services" className="ds-story py-14 md:py-20">
      <div className="ds-container">
        <div className="max-w-2xl">
          <p className="ds-eyebrow">Services</p>
          <h2 className="ds-h2 mt-3">{copy.servicesHeading}</h2>
          <p className="ds-lead mt-4">{copy.servicesLead}</p>
        </div>
        <div className="mt-8 grid gap-10 lg:grid-cols-2">
          <ol className="grid gap-5 lg:gap-0">
            {site.offers.map((service, index) => (
              <li
                key={service.title}
                className={`ds-story-step ds-story-step-${index} ds-card p-6 lg:border-0 lg:!bg-transparent lg:!shadow-none`}
              >
                <span className="ds-icon-tile">
                  <Icon name={service.icon} />
                </span>
                <h3 className="ds-h2 mt-4 !text-3xl">{service.title}</h3>
                <p className="ds-lead mt-3">{service.body}</p>
              </li>
            ))}
          </ol>
          <div className="hidden lg:block">
            <div
              className="ds-story-device ds-browser ds-card ds-shadow-float"
              aria-hidden="true"
            >
              <div className="ds-browser-bar">
                <span className="ds-browser-dot" />
                <span className="ds-browser-dot" />
                <span className="ds-browser-dot" />
                <span className="ml-2 rounded-full bg-sand px-3 py-0.5 text-xs font-bold text-muted">
                  yourbusiness.com
                </span>
              </div>
              <div className="relative h-[22rem]">
                {STORY_SCREENS.map((kind, index) => (
                  <div
                    key={kind}
                    className={`ds-story-screen ds-story-screen-${index} absolute inset-0`}
                  >
                    <StoryScreen kind={kind} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Steven's working principles, from his own profile. */
export function Principles() {
  return (
    <section className="py-14 md:py-20">
      <div className="ds-container">
        <p className="ds-eyebrow">Principles</p>
        <h2 className="ds-h2 mt-3">{copy.principlesHeading}</h2>
        <ul className="mt-8 grid gap-5 md:grid-cols-3">
          {copy.principles.map((item) => (
            <li key={item.title} className="ds-card ds-reveal flex gap-4 p-6">
              <span className="ds-icon-tile shrink-0">
                <Icon name="check" />
              </span>
              <span>
                <span className="ds-h3 block">{item.title}</span>
                <span className="ds-body mt-1 block">{item.body}</span>
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-10 border-t-2 border-[var(--t-outline)] pt-8">
          <h3 className="ds-h3">{copy.toolsHeading}</h3>
          <ul className="mt-4 flex flex-wrap gap-2.5">
            {copy.tools.map((tool) => (
              <li key={tool} className="ds-chip ds-tool">
                {tool}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/**
 * "Thirty years of experience, multiplied" (Steven, 2026-12-23): how he builds with AI
 * agents while staying in charge. The diagram shows him on top, the agents doing the
 * work, and the project at the end; pulses run down the lines while motion is allowed.
 */
export function Multiplied() {
  const m = copy.multiplied;
  return (
    <section
      className="ds-multiplied py-14 md:py-20"
      aria-labelledby="multiplied-heading"
    >
      <div className="ds-container grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="ds-reveal">
          <p className="ds-eyebrow ds-multiplied-eyebrow">{m.eyebrow}</p>
          <h2
            id="multiplied-heading"
            className="ds-h2 ds-multiplied-heading mt-3"
          >
            {m.heading}
          </h2>
          <p className="ds-lead ds-multiplied-body mt-5">{m.body}</p>
        </div>
        <div className="ds-orchestra ds-reveal" aria-hidden="true">
          <div className="ds-orchestra-lead">
            <Image
              src="/brand/stack-original-sm.webp"
              alt=""
              width={40}
              height={49}
            />
            <span>
              <strong>{m.lead.title}</strong>
              <small>{m.lead.note}</small>
            </span>
          </div>
          <div className="ds-orchestra-wires">
            {m.agents.map((agent, index) => (
              <span
                key={agent.title}
                className="ds-orchestra-wire"
                style={{ "--i": index } as CSSProperties}
              />
            ))}
          </div>
          <ul className="ds-orchestra-agents">
            {m.agents.map((agent, index) => (
              <li key={agent.title} style={{ "--i": index } as CSSProperties}>
                <strong>{agent.title}</strong>
                <small>{agent.note}</small>
              </li>
            ))}
          </ul>
          <div className="ds-orchestra-wires ds-orchestra-wires-out">
            {m.agents.map((agent, index) => (
              <span
                key={agent.title}
                className="ds-orchestra-wire"
                style={{ "--i": index + 2 } as CSSProperties}
              />
            ))}
          </div>
          <div className="ds-orchestra-result">{m.result}</div>
        </div>
      </div>
    </section>
  );
}
