/* Illustrations of the kind of sites Steven builds, drawn with blocks so nobody mistakes them for real clients. */

/** A made-up example layout, drawn with blocks, so nobody mistakes it for a real client. */
export function ExampleStore() {
  return (
    <figure
      role="img"
      aria-label="Illustration: an example online store layout, with a banner, product tiles and a basket button"
      className="ds-browser ds-card"
    >
      <div className="ds-browser-bar" aria-hidden="true">
        <span className="ds-browser-dot" />
        <span className="ds-browser-dot" />
        <span className="ds-browser-dot" />
        <span className="ml-2 text-xs font-bold text-muted">yourshop.com</span>
      </div>
      <div className="grid gap-3 p-4" aria-hidden="true">
        <div className="flex items-center justify-between">
          <span className="ds-block h-3 w-20" />
          <span className="ds-block ds-block-accent h-6 w-16 rounded-full" />
        </div>
        <div className="ds-block flex h-28 items-end bg-[var(--b-sky)] p-3">
          <span className="ds-block ds-block-warm h-3 w-28" />
        </div>
        <div className="grid grid-cols-3 gap-3">
          {[0, 1, 2].map((tile) => (
            <span key={tile} className="grid gap-1.5">
              <span className={`ds-block aspect-square ${tile === 1 ? "bg-[var(--b-peach)]" : ""}`} />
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
      className="ds-card w-40 overflow-hidden rounded-[1.4rem] bg-surface p-3"
    >
      <div className="grid gap-2" aria-hidden="true">
        <span className="ds-block mx-auto h-1.5 w-10" />
        <span className="ds-block h-3 w-3/4" />
        <span className="grid grid-cols-5 gap-1">
          {Array.from({ length: 15 }, (_, day) => (
            <span key={day} className={`ds-block aspect-square ${day === 7 ? "ds-block-accent" : ""}`} />
          ))}
        </span>
        <span className="ds-block ds-block-accent h-6 rounded-full" />
      </div>
    </figure>
  );
}
