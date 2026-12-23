import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DraftNotice } from "@/components/DraftNotice";
import { Logo } from "@/components/system/Logo";
import { launched } from "@/lib/site";
import directions from "../../../content/directions.json";

export const metadata: Metadata = { title: "Home page mockups, round 3" };

// The chooser for the round 3 mockups. Gone after launch.
export default function Directions() {
  if (launched) notFound();
  return (
    <div data-theme="card" className="flex-1">
      <DraftNotice />
      <main className="ds-container py-14 md:py-20">
        <Logo />
        <h1 className="ds-h2 mt-10">Four home pages to choose from</h1>
        <p className="ds-lead mt-4 max-w-2xl">
          One design system, four looks. Each one carries a newsletter banner onto the site, so readers land somewhere that feels
          familiar. Open each on your phone too.
        </p>
        <ul className="mt-10 grid gap-5 md:grid-cols-2">
          {directions.map((direction, index) => (
            <li key={direction.id}>
              <a href={`/directions/${direction.id}`} className="ds-card ds-card-lift block p-6">
                <span data-theme={direction.id} className="ds-chip">
                  Mockup {index + 1}
                </span>
                <span className="ds-h3 mt-4 block">{direction.name}</span>
                <span className="ds-body mt-2 block">{direction.summary}</span>
              </a>
            </li>
          ))}
          <li>
            <a href="/design-system" className="ds-card ds-card-lift block p-6">
              <span className="ds-chip">Shared</span>
              <span className="ds-h3 mt-4 block">The design system</span>
              <span className="ds-body mt-2 block">Colors, type, buttons, cards and logo rules behind all four.</span>
            </a>
          </li>
        </ul>
      </main>
    </div>
  );
}
