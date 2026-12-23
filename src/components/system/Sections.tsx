import { DraftNotice } from "@/components/DraftNotice";
import { WorkShot } from "@/components/WorkShot";
import { prelaunchOnly, site, work } from "@/lib/site";
import copy from "../../../content/home.json";
import Image from "next/image";
import type { CSSProperties } from "react";
import { Icon } from "./Icon";
import { Spotlight } from "./Spotlight";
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
          <a href="#top" className="inline-flex min-h-11 items-center">
            <Logo size="sm" />
          </a>
          <nav aria-label="Main" className="flex items-center gap-1">
            <a href="#services" className="ds-nav-link hidden md:inline-flex">
              What I build
            </a>
            <a href="#work" className="ds-nav-link hidden md:inline-flex">
              Work
            </a>
            <a href="#how" className="ds-nav-link hidden md:inline-flex">
              How it works
            </a>
            <a href="#contact" className="ds-btn ds-btn-primary ds-btn-sm ml-2">
              Say hello
            </a>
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
    <ul className={`grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 ${className}`}>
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

export function Services({ layout = "grid" }: { layout?: "grid" | "rows" }) {
  return (
    <section id="services" className="py-20 md:py-28">
      <div className="ds-container">
        <div className="max-w-2xl">
          <p className="ds-eyebrow">Services</p>
          <h2 className="ds-h2 mt-3">{copy.servicesHeading}</h2>
          <p className="ds-lead mt-4">{copy.servicesLead}</p>
        </div>
        {layout === "grid" ? (
          <Spotlight className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {site.offers.map((service) => (
              <li key={service.title} className="ds-card ds-card-lift ds-spot ds-reveal p-6">
                <span className="ds-icon-tile">
                  <Icon name={service.icon} />
                </span>
                <h3 className="ds-h3 mt-5">{service.title}</h3>
                <p className="ds-body mt-2">{service.body}</p>
              </li>
            ))}
          </Spotlight>
        ) : (
          <ul className="mt-12 grid border-t-2 border-line">
            {site.offers.map((service, index) => (
              <li
                key={service.title}
                className="ds-reveal grid gap-3 border-b-2 border-line py-7 md:grid-cols-[4rem_minmax(0,1fr)_minmax(0,1.4fr)] md:items-baseline"
              >
                <span className="font-display text-lg font-semibold text-muted">0{index + 1}</span>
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
    <section id="how" className={`py-20 md:py-28 ${tone === "sand" ? "bg-sand" : ""}`}>
      <div className="ds-container">
        <p className="ds-eyebrow">The process</p>
        <h2 className="ds-h2 mt-3">{copy.processHeading}</h2>
        <ol className="ds-steps relative mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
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
    <section id="work" className="py-20 md:py-28">
      <div className="ds-container">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="ds-eyebrow">Work</p>
            <h2 className="ds-h2 mt-3">{copy.workHeading}</h2>
            <p className="ds-lead mt-4">{copy.workLead}</p>
          </div>
        </div>
        <ul className="mt-12 grid gap-8 md:grid-cols-2">
          {work.map((item) => (
            <li key={item.slug} className="ds-clip">
              <WorkShot item={item} />
              <div className="mt-4">
                <p className="text-sm font-bold uppercase tracking-wide text-muted">{item.kind}</p>
                <h3 className="ds-h3 mt-1">{item.title}</h3>
                <p className="ds-body mt-1">{item.blurb}</p>
                {item.url ? (
                  <a href={item.url} className="ds-link">
                    Visit {item.address}
                    <span className="sr-only"> ({item.title})</span>
                  </a>
                ) : null}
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
    <section id="about" className="py-20 md:py-28">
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
    <section id="contact" className="py-20 md:py-28">
      <div className="ds-container">
        <div className="ds-card grid items-center gap-8 p-6 md:grid-cols-[minmax(0,1.4fr)_auto] md:p-12">
          <div>
            <p className="ds-eyebrow">Contact</p>
            <h2 className="ds-h2 mt-3">{site.contact.heading}</h2>
            <p className="ds-lead mt-4 max-w-2xl">{site.contact.body}</p>
          </div>
          <a href={site.contact.callUrl} className="ds-btn ds-btn-primary w-full md:w-auto">
            {site.contact.callLabel}
          </a>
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
          <a href={site.contact.callUrl}>{site.contact.callShort}</a>
          <a href="https://arcade.monkeylovestack.com">Monkey Arcade</a>
        </div>
      </div>
      <p className="ds-giant -mb-[0.12em] px-4" aria-hidden="true">
        Monkey LoveStack
      </p>
    </footer>
  );
}

/** A band of the kinds of work, scrolling sideways. Decorative: the services section says the same in full. */
export function Ticker() {
  const words = [...copy.ticker, ...copy.ticker, ...copy.ticker];
  return (
    <div className="ds-band overflow-clip py-5" aria-hidden="true">
      <div className="ds-ticker flex w-max gap-10 font-display text-2xl font-bold md:text-3xl">
        {words.map((word, index) => (
          <span key={index} className="flex items-center gap-10">
            {word}
            <span className="ds-band-heart">♥</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/** One big sentence whose words fill in as it crosses the screen, then three numbers that count up. */
export function Statement() {
  const words = copy.statement.split(" ");
  const span = 70 / words.length;
  return (
    <section className="py-24 md:py-36">
      <div className="ds-container">
        <div className="ds-statement-wrap">
          <p className="ds-statement max-w-5xl">
            {words.map((word, index) => (
              <span
                key={index}
                className="ds-word"
                style={{ animationRange: `cover ${10 + index * span}% cover ${10 + (index + 1) * span + 6}%` }}
              >
                {word}{" "}
              </span>
            ))}
          </p>
        </div>
        <ul className="mt-16 grid gap-10 border-t-2 border-[var(--t-outline)] pt-10 md:grid-cols-3">
          {copy.stats.map((stat) => (
            <li key={stat.label}>
              <span
                className={`ds-count block ${stat.value >= 10 ? "ds-count-up" : ""}`}
                style={{ "--to": stat.value } as CSSProperties}
                aria-hidden="true"
              />
              <span className="sr-only">{stat.value} </span>
              <span className="mt-3 block text-lg font-bold">{stat.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
