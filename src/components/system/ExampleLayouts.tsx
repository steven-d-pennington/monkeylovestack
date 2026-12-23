import type { CSSProperties } from "react";

/*
 * Illustrations of the kind of sites Steven builds, drawn with blocks so nobody
 * mistakes them for real clients. On the home page each block "builds" in turn
 * (`ds-build`, ordered by --i) so the store assembles itself as the page opens.
 */

const order = (i: number) => ({ "--i": i }) as CSSProperties;

export function ExampleStore() {
  return (
    <figure
      role="img"
      aria-label="Illustration: an example online store layout, with a banner, product tiles and a basket button"
      className="ds-browser ds-card ds-shadow-float"
    >
      <div className="ds-browser-bar" aria-hidden="true">
        <span className="ds-browser-dot" />
        <span className="ds-browser-dot" />
        <span className="ds-browser-dot" />
        <span className="ml-2 rounded-full bg-sand px-3 py-0.5 text-xs font-bold text-muted">yourshop.com</span>
      </div>
      <div className="grid gap-3 p-4" aria-hidden="true">
        <div className="flex items-center justify-between">
          <span className="ds-block ds-build h-3 w-20" style={order(0)} />
          <span className="flex items-center gap-2">
            <span className="ds-block ds-build h-2 w-10" style={order(1)} />
            <span className="ds-block ds-build h-2 w-10" style={order(1)} />
            <span className="ds-block ds-block-accent ds-build relative h-6 w-16 rounded-full" style={order(2)}>
              <span className="ds-badge ds-build" style={order(9)} />
            </span>
          </span>
        </div>
        <div className="ds-block ds-build ds-banner flex h-32 flex-col justify-end gap-2 p-4" style={order(3)}>
          <span className="ds-block ds-build h-3.5 w-40 bg-[var(--b-navy)]" style={order(4)} />
          <span className="ds-block ds-build h-2 w-28 bg-[var(--b-white)]" style={order(5)} />
          <span className="ds-block ds-block-warm ds-build mt-1 h-5 w-20 rounded-full" style={order(6)} />
        </div>
        <div className="grid grid-cols-3 gap-3">
          {[0, 1, 2].map((tile) => (
            <span key={tile} className="ds-build grid gap-1.5" style={order(7 + tile * 0.5)}>
              <span className={`ds-block ds-tile ds-tile-${tile} aspect-square`} />
              <span className="ds-block h-2 w-3/4" />
              <span className="ds-block ds-block-accent h-2 w-1/3" />
            </span>
          ))}
        </div>
      </div>
    </figure>
  );
}

export function ExampleBooking() {
  return (
    <figure
      role="img"
      aria-label="Illustration: an example booking page on a phone, with a calendar and a Book button"
      className="ds-card ds-shadow-float w-40 overflow-hidden rounded-[1.4rem] bg-surface p-3"
    >
      <div className="grid gap-2" aria-hidden="true">
        <span className="ds-block mx-auto h-1.5 w-10" />
        <span className="ds-block ds-build h-3 w-3/4" style={order(8)} />
        <span className="grid grid-cols-5 gap-1">
          {Array.from({ length: 15 }, (_, day) => (
            <span
              key={day}
              className={`ds-block ds-build aspect-square ${day === 7 ? "ds-block-accent ds-pulse" : ""}`}
              style={order(8 + day * 0.12)}
            />
          ))}
        </span>
        <span className="ds-block ds-block-accent ds-build h-6 rounded-full" style={order(11)} />
      </div>
    </figure>
  );
}

/** Four example screens for the sticky story: website, store, bookings, automations. */
export function StoryScreen({ kind }: { kind: string }) {
  if (kind === "site")
    return (
      <div className="grid gap-3 p-5">
        <span className="ds-block ds-banner h-36" />
        <span className="ds-block h-4 w-2/3 bg-[var(--b-navy)]" />
        <span className="ds-block h-2.5 w-full" />
        <span className="ds-block h-2.5 w-5/6" />
        <span className="ds-block ds-block-accent mt-2 h-8 w-32 rounded-full" />
      </div>
    );
  if (kind === "store")
    return (
      <div className="grid grid-cols-2 gap-3 p-5">
        {[0, 1, 2, 3].map((tile) => (
          <span key={tile} className="grid gap-1.5">
            <span className={`ds-block ds-tile ds-tile-${tile % 3} aspect-square`} />
            <span className="ds-block h-2 w-3/4" />
            <span className="ds-block ds-block-accent h-2 w-1/3" />
          </span>
        ))}
      </div>
    );
  if (kind === "calendar")
    return (
      <div className="grid gap-3 p-5">
        <span className="ds-block h-4 w-1/2 bg-[var(--b-navy)]" />
        <span className="grid grid-cols-7 gap-1.5">
          {Array.from({ length: 28 }, (_, day) => (
            <span key={day} className={`ds-block aspect-square ${day === 10 || day === 17 ? "ds-block-accent" : ""}`} />
          ))}
        </span>
        <span className="ds-block ds-block-accent h-8 rounded-full" />
      </div>
    );
  return (
    <div className="grid gap-4 p-5">
      {["New order arrives", "Customer gets an email", "Your sheet updates", "You get a daily summary"].map((step, index) => (
        <span key={step} className="flex items-center gap-3">
          <span className={`ds-num !size-8 shrink-0 text-sm ${index === 3 ? "!bg-[var(--b-orange)]" : ""}`}>{index + 1}</span>
          <span className="ds-card flex-1 px-3 py-2 text-sm font-bold">{step}</span>
        </span>
      ))}
    </div>
  );
}
