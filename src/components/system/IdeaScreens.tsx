import type { CSSProperties, ReactNode } from "react";

/*
 * Small example screens for the Ideas section, one per kind of business. Like the
 * hero's example store they are drawn with blocks plus a few generic labels, so nobody
 * mistakes them for a real client. Each block "builds" in turn (`ds-build`, --i) and the
 * whole screen rebuilds when the visitor picks another idea, because the parent re-keys it.
 */

const order = (i: number) => ({ "--i": i }) as CSSProperties;

function Browser({
  address,
  label,
  children,
}: {
  address: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <figure
      role="img"
      aria-label={label}
      className="ds-browser ds-card ds-shadow-float"
    >
      <div className="ds-browser-bar" aria-hidden="true">
        <span className="ds-browser-dot" />
        <span className="ds-browser-dot" />
        <span className="ds-browser-dot" />
        <span className="ml-2 rounded-full bg-sand px-3 py-0.5 text-xs font-bold text-muted">
          {address}
        </span>
      </div>
      <div
        className="ds-idea-screen grid content-start gap-3 p-4"
        aria-hidden="true"
      >
        {children}
      </div>
    </figure>
  );
}

/** A floating note that overlaps the screen's corner, like a notification. */
function Note({ i, children }: { i: number; children: ReactNode }) {
  return (
    <span className="ds-idea-note ds-build" style={order(i)} aria-hidden="true">
      {children}
    </span>
  );
}

const Button = ({
  i,
  children,
  warm = false,
}: {
  i: number;
  children: ReactNode;
  warm?: boolean;
}) => (
  <span
    className={`ds-idea-button ds-build ${warm ? "ds-idea-button-warm" : ""}`}
    style={order(i)}
  >
    {children}
  </span>
);

function Bakery() {
  const items = [
    { tile: 1, name: "Pumpkin pie", tag: "" },
    { tile: 0, name: "Cinnamon rolls, 6", tag: "" },
    { tile: 2, name: "Sourdough loaf", tag: "Sold out" },
  ];
  return (
    <div className="relative">
      <Browser
        address="yourbakery.com"
        label="Illustration: an example bakery preorder page with three items, a pickup time and a Place preorder button"
      >
        <span className="ds-idea-title ds-build" style={order(0)}>
          Holiday preorders
        </span>
        {items.map((item, index) => (
          <span
            key={item.name}
            className="ds-build flex items-center gap-3"
            style={order(1 + index)}
          >
            <span
              className={`ds-block ds-tile ds-tile-${item.tile} size-10 shrink-0`}
            />
            <span className="flex-1 text-sm font-bold">{item.name}</span>
            {item.tag ? (
              <span className="ds-idea-tag">{item.tag}</span>
            ) : (
              <span className="ds-idea-stepper">− 1 +</span>
            )}
          </span>
        ))}
        <span className="ds-idea-pill ds-build" style={order(4)}>
          Pick up: Saturday, 9:00
        </span>
        <Button i={5} warm>
          Place preorder
        </Button>
      </Browser>
      <Note i={8}>Tomorrow: 14 pies, 9 dozen rolls</Note>
    </div>
  );
}

function Salon() {
  const slots = ["9:00", "10:30", "1:00", "2:30", "3:00", "4:30"];
  return (
    <div className="relative mx-auto w-full max-w-xs">
      <figure
        role="img"
        aria-label="Illustration: an example booking page on a phone, with days, open times and a Book button"
        className="ds-card ds-shadow-float overflow-hidden rounded-[1.6rem] bg-surface p-4"
      >
        <div
          className="ds-idea-screen grid content-start gap-3"
          aria-hidden="true"
        >
          <span className="ds-block mx-auto h-1.5 w-12" />
          <span className="ds-idea-title ds-build" style={order(0)}>
            Book a visit
          </span>
          <span className="grid grid-cols-5 gap-1.5">
            {["Mon", "Tue", "Wed", "Thu", "Fri"].map((day, index) => (
              <span
                key={day}
                className={`ds-idea-day ds-build ${index === 2 ? "ds-idea-day-on" : ""}`}
                style={order(1 + index * 0.3)}
              >
                {day}
              </span>
            ))}
          </span>
          <span className="grid grid-cols-3 gap-1.5">
            {slots.map((slot, index) => (
              <span
                key={slot}
                className={`ds-idea-slot ds-build ${index === 4 ? "ds-idea-slot-on" : ""} ${index === 1 ? "ds-idea-slot-gone" : ""}`}
                style={order(3 + index * 0.3)}
              >
                {slot}
              </span>
            ))}
          </span>
          <Button i={6}>Book Wednesday, 3:00</Button>
        </div>
      </figure>
      <Note i={9}>Reminder: see you tomorrow at 3:00</Note>
    </div>
  );
}

function Trades() {
  return (
    <div className="relative">
      <Browser
        address="yourcompany.com/quote"
        label="Illustration: an example quote request form with job details, three photos and a Send button"
      >
        <span className="ds-idea-title ds-build" style={order(0)}>
          Get a free quote
        </span>
        <span className="ds-idea-field ds-build" style={order(1)}>
          What needs doing?
        </span>
        <span className="ds-idea-field ds-build" style={order(2)}>
          Address of the job
        </span>
        <span className="grid grid-cols-4 gap-2">
          {[2, 0, 1].map((tile, index) => (
            <span
              key={tile}
              className={`ds-block ds-tile ds-tile-${tile} ds-build aspect-square`}
              style={order(3 + index * 0.4)}
            />
          ))}
          <span
            className="ds-idea-add ds-build aspect-square"
            style={order(4.5)}
          >
            +
          </span>
        </span>
        <Button i={6}>Send request</Button>
      </Browser>
      <Note i={9}>New quote request, 3 photos</Note>
    </div>
  );
}

function Maker() {
  return (
    <div className="relative">
      <Browser
        address="yourshop.com"
        label="Illustration: an example product page with a photo, a price, a few left in stock and an Add to basket button"
      >
        <span className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-4">
          <span
            className="ds-block ds-tile ds-tile-1 ds-build aspect-square"
            style={order(0)}
          />
          <span className="grid content-start gap-2.5">
            <span className="ds-idea-title ds-build" style={order(1)}>
              Hand-poured candle
            </span>
            <span className="ds-block ds-build h-2 w-full" style={order(2)} />
            <span className="ds-block ds-build h-2 w-4/5" style={order(2.3)} />
            <span className="ds-idea-tag ds-build w-fit" style={order(3)}>
              Only 3 left
            </span>
            <Button i={4} warm>
              Add to basket
            </Button>
          </span>
        </span>
        <span className="grid grid-cols-4 gap-2">
          {[0, 2, 1, 0].map((tile, index) => (
            <span
              key={index}
              className={`ds-block ds-tile ds-tile-${tile} ds-build aspect-square`}
              style={order(5 + index * 0.3)}
            />
          ))}
        </span>
      </Browser>
      <Note i={9}>You changed the price. Live now.</Note>
    </div>
  );
}

function Community() {
  const events = [
    { month: "Mar", day: "8", name: "Spring cleanup", going: "23 going" },
    { month: "Mar", day: "15", name: "Potluck supper", going: "41 going" },
    { month: "Mar", day: "22", name: "Volunteer training", going: "9 going" },
  ];
  return (
    <div className="relative">
      <Browser
        address="yourgroup.org"
        label="Illustration: an example events page with three events, head counts and a Donate button"
      >
        <span className="flex items-center justify-between">
          <span className="ds-idea-title ds-build" style={order(0)}>
            Coming up
          </span>
          <Button i={1} warm>
            Donate
          </Button>
        </span>
        {events.map((event, index) => (
          <span
            key={event.name}
            className="ds-build flex items-center gap-3"
            style={order(2 + index)}
          >
            <span className="ds-idea-date">
              <span>{event.month}</span>
              <strong>{event.day}</strong>
            </span>
            <span className="flex-1 text-sm font-bold">{event.name}</span>
            <span className="ds-idea-pill">{event.going}</span>
          </span>
        ))}
      </Browser>
      <Note i={8}>Newsletter sent to 312 members</Note>
    </div>
  );
}

function Team() {
  const bars = [40, 65, 50, 85, 70];
  return (
    <div className="relative">
      <Browser
        address="yourcompany.app"
        label="Illustration: an example dashboard with a chart and an AI helper offering drafted replies to review"
      >
        <span className="flex items-center justify-between">
          <span className="ds-idea-title ds-build" style={order(0)}>
            This week
          </span>
          <span className="ds-idea-pill ds-build" style={order(1)}>
            6 hours saved
          </span>
        </span>
        <span className="ds-idea-chart">
          {bars.map((height, index) => (
            <span
              key={index}
              className={`ds-idea-bar ds-build ${index === 3 ? "ds-idea-bar-on" : ""}`}
              style={{ ...order(2 + index * 0.4), height: `${height}%` }}
            />
          ))}
        </span>
        <span className="grid grid-cols-3 gap-2 text-center text-xs font-bold">
          {["Form", "Sheet", "Email"].map((step, index) => (
            <span
              key={step}
              className="ds-idea-flow ds-build"
              style={order(5 + index * 0.4)}
            >
              {step}
            </span>
          ))}
        </span>
      </Browser>
      <Note i={9}>AI drafted 4 replies. Ready for you to check.</Note>
    </div>
  );
}

const SCREENS: Record<string, () => ReactNode> = {
  bakery: Bakery,
  salon: Salon,
  trades: Trades,
  maker: Maker,
  community: Community,
  team: Team,
};

export function IdeaScreen({ id }: { id: string }) {
  const Screen = SCREENS[id] ?? Bakery;
  return <Screen />;
}
