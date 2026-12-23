import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DraftNotice } from "@/components/DraftNotice";
import { Logo } from "@/components/system/Logo";
import { launched } from "@/lib/site";
import directions from "../../../content/directions.json";

export const metadata: Metadata = { title: "Home page versions, round 4" };

// The chooser for the round 4 versions of the Calling card home page. Gone after launch.
export default function Directions() {
  if (launched) notFound();
  return (
    <div data-theme="card" className="flex-1">
      <DraftNotice />
      <main className="ds-container py-14 md:py-20">
        <Logo />
        <h1 className="ds-h2 mt-10">Five versions of the Calling card home page</h1>
        <p className="ds-lead mt-4 max-w-2xl">
          Same look and words in all five. Each has a different background that reacts to your mouse, and a different way of
          moving as you scroll. Try them on a computer first, then on your phone.
        </p>
        <ul className="mt-10 grid gap-5 md:grid-cols-2">
          {directions.map((direction, index) => (
            <li key={direction.id}>
              <a href={`/directions/${direction.id}`} className="ds-card ds-card-lift block p-6">
                <span className="ds-chip">Version {index + 1}</span>
                <span className="ds-h3 mt-4 block">{direction.name}</span>
                <span className="ds-body mt-2 block">{direction.summary}</span>
              </a>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
