import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { DraftNotice } from "@/components/DraftNotice";
import { Icon } from "@/components/system/Icon";
import { Logo } from "@/components/system/Logo";
import { launched } from "@/lib/site";

export const metadata: Metadata = { title: "Monkey LoveStack design system" };

const CORE = [
  ["Navy", "--b-navy", "Stack's fur, text, outlines"],
  ["Cloud blue", "--b-cloud", "Links, the cloud, primary buttons"],
  ["Cloud deep", "--b-cloud-deep", "Hover and pressed"],
  ["Sky", "--b-sky", "Hello Stack hero, soft fills"],
  ["Peach", "--b-peach", "Stack's face, warm accents"],
  ["Orange", "--b-orange", "Ears and tongue, tiny highlights"],
  ["Sunshine", "--b-sun", "Poster hero"],
  ["Heart red", "--b-heart-red", "The heart, sparingly"],
  ["Forest", "--b-forest", "Front porch hero"],
  ["Gold", "--b-gold", "Front porch accent"],
  ["Cream", "--b-cream", "Warm canvas"],
] as const;

const THEMES = [
  { id: "card", name: "Calling card (live)" },
  { id: "sky", name: "Hello Stack" },
  { id: "poster", name: "Poster" },
  { id: "porch", name: "Front porch" },
];

const TYPE = [
  ["Display", "ds-display", "Websites that feel like you."],
  ["Heading 2", "ds-h2", "What I build"],
  ["Heading 3", "ds-h3", "Online stores"],
  ["Lead", "ds-lead", "A short paragraph under a heading, for the main idea."],
  ["Body", "ds-body", "Body text for cards and longer reading. Comfortable line height, muted ink."],
] as const;

// The design system, shown with its own parts. Gone after launch with the mockups.
export default function DesignSystem() {
  if (launched) notFound();
  return (
    <div data-theme="card" className="flex-1">
      <DraftNotice />
      <main className="ds-container py-14 md:py-20">
        <Logo />
        <h1 className="ds-display mt-10 md:!text-6xl">Design system v1</h1>
        <p className="ds-lead mt-4 max-w-2xl">
          One set of parts with four themes. Every color is a named token, so switching a page from one look to another is
          one attribute. The brand colors come from the original logo.
        </p>

        <section className="mt-16">
          <h2 className="ds-h2">1. The logo</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <div className="ds-card flex min-h-48 items-center justify-center p-6">
              <Logo size="lg" />
            </div>
            <div className="ds-card flex min-h-48 items-center justify-center bg-navy p-6">
              <Logo size="lg" light />
            </div>
            <div className="ds-card flex min-h-48 items-center justify-center gap-6 p-6">
              <Logo size="md" showName={false} />
              <Logo size="sm" showName={false} />
            </div>
          </div>
          <ul className="ds-body mt-6 grid gap-2 md:grid-cols-2">
            <li>Use Steven&apos;s original art: Stack hugging the circuit cloud. Never redraw or stretch it.</li>
            <li>The name stacks: &quot;Monkey&quot; in navy over &quot;LoveStack&quot; in cloud blue.</li>
            <li>Keep clear space around the logo at least as wide as Stack&apos;s ear.</li>
            <li>Smallest size: 32px tall for Stack, 16px for the words.</li>
          </ul>
        </section>

        <section className="mt-16">
          <h2 className="ds-h2">2. Stack on the page</h2>
          <div className="mt-8 grid items-center gap-8 md:grid-cols-[auto_minmax(0,1fr)]">
            <div className="flex flex-wrap items-end gap-6">
              <Image src="/brand/stack-original-sm.webp" alt="Stack hugging the cloud" width={110} height={135} />
              <Image src="/brand/stack-wave.webp" alt="Stack waving hello" width={180} height={132} />
            </div>
            <ul className="ds-body grid gap-2">
              <li>Stack is a guest, not the headline: at most one Stack per screen, never wider than a third of it.</li>
              <li>Two poses so far, from the newsletter: hugging the cloud (the logo) and waving.</li>
              <li>Waves are a bent elbow with an open palm beside the head. Never a straight, outstretched arm.</li>
              <li>No squashing, stretching or recoloring his fur.</li>
            </ul>
          </div>
        </section>

        <section className="mt-16">
          <h2 className="ds-h2">3. Brand colors</h2>
          <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {CORE.map(([name, token, use]) => (
              <li key={token} className="ds-card overflow-hidden">
                <span className="block h-20" style={{ background: `var(${token})` }} />
                <span className="block p-3">
                  <span className="block font-bold">{name}</span>
                  <code className="block text-xs text-muted">{token}</code>
                  <span className="mt-1 block text-sm text-muted">{use}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-16">
          <h2 className="ds-h2">4. Four themes, same parts</h2>
          <p className="ds-lead mt-4 max-w-2xl">Each theme sets the same token names: canvas, surface, ink, muted, line, accent, hero and footer.</p>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {THEMES.map((direction) => (
              <div key={direction.id} data-theme={direction.id} className="ds-card overflow-hidden !bg-canvas">
                <div className="ds-hero ds-on-hero p-6">
                  <p className="ds-eyebrow !text-current opacity-80">{direction.name}</p>
                  <p className="mt-2 font-display text-3xl font-bold leading-tight">Built with care.</p>
                </div>
                <div className="grid gap-4 p-6">
                  <div className="flex flex-wrap gap-3">
                    <span className="ds-btn ds-btn-primary">Primary</span>
                    <span className="ds-btn ds-btn-secondary">Secondary</span>
                  </div>
                  <div className="ds-card flex items-start gap-4 p-4">
                    <span className="ds-icon-tile shrink-0">
                      <Icon name="store" />
                    </span>
                    <span>
                      <span className="ds-h3 block">Card title</span>
                      <span className="ds-body block">Cards hold one idea each.</span>
                    </span>
                  </div>
                  <span className="ds-chip w-fit">Chip</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <h2 className="ds-h2">5. Type</h2>
          <p className="ds-lead mt-4 max-w-2xl">
            Fredoka for the logo everywhere. Headings: Fredoka (Hello Stack, Poster), Plus Jakarta Sans (Calling card),
            Fraunces (Front porch). Body: Nunito, or Plus Jakarta Sans in Calling card.
          </p>
          <ul className="mt-8 grid gap-6 border-t-2 border-line pt-6">
            {TYPE.map(([name, cls, sample]) => (
              <li key={name} className="grid gap-2 md:grid-cols-[10rem_minmax(0,1fr)] md:items-baseline">
                <code className="text-sm text-muted">
                  {name} · .{cls}
                </code>
                <span className={cls}>{sample}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-16">
          <h2 className="ds-h2">6. Shape, space and motion</h2>
          <ul className="ds-body mt-6 grid gap-2 md:grid-cols-2">
            <li>Cards: 14px corners and a 2px outline, like the newsletter card. Buttons are pills.</li>
            <li>Spacing on a 4px grid. Sections get 80 to 112px of air top and bottom.</li>
            <li>Content width 1152px. Tap targets at least 44px.</li>
            <li>Motion: things rise in as they scroll into view, 220ms ease for hovers. All of it switches off for people who ask for less motion.</li>
          </ul>
        </section>
      </main>
    </div>
  );
}
