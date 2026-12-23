import { useId } from "react";

/**
 * Service glyphs drawn in the heart family's style: thick navy outline,
 * the heart's blue gradient inside, light circuit-blue details.
 */
export function ServiceIcon({
  kind,
  className = "",
}: {
  kind: "web" | "app" | "ai";
  className?: string;
}) {
  const id = useId();
  const fill = `${id}-fill`;
  const stroke = {
    stroke: "var(--t-brand-navy)",
    strokeWidth: 6,
    strokeLinejoin: "round" as const,
    strokeLinecap: "round" as const,
  };
  const detail = {
    fill: "none",
    stroke: "var(--t-heart-line)",
    strokeWidth: 4,
    strokeLinecap: "round" as const,
  };
  return (
    <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={fill} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: "var(--t-heart-top)" }} />
          <stop offset="1" style={{ stopColor: "var(--t-heart-bottom)" }} />
        </linearGradient>
      </defs>
      {kind === "web" ? (
        <>
          <rect
            x="8"
            y="16"
            width="80"
            height="64"
            rx="12"
            fill={`url(#${fill})`}
            {...stroke}
          />
          <path d="M8 34 H 88" {...stroke} />
          <circle cx="20" cy="25" r="3" fill="var(--t-heart-line)" />
          <circle cx="30" cy="25" r="3" fill="var(--t-heart-line)" />
          <path d="M22 50 H 58 M22 62 H 46" {...detail} />
          <rect
            x="62"
            y="46"
            width="14"
            height="20"
            rx="4"
            fill="var(--t-heart-line)"
          />
        </>
      ) : null}
      {kind === "app" ? (
        <>
          <rect
            x="26"
            y="6"
            width="44"
            height="84"
            rx="12"
            fill={`url(#${fill})`}
            {...stroke}
          />
          <path d="M40 16 H 56" {...detail} />
          <rect
            x="35"
            y="28"
            width="26"
            height="14"
            rx="4"
            fill="var(--t-heart-line)"
          />
          <path d="M36 54 H 60 M36 64 H 52" {...detail} />
          <circle cx="48" cy="78" r="3.5" fill="var(--t-heart-line)" />
        </>
      ) : null}
      {kind === "ai" ? (
        <>
          <path
            d="M44 10 C 47 30, 54 37, 74 40 C 54 43, 47 50, 44 70 C 41 50, 34 43, 14 40 C 34 37, 41 30, 44 10 Z"
            fill={`url(#${fill})`}
            {...stroke}
          />
          <path
            d="M74 58 C 75.5 66, 78 68.5, 86 70 C 78 71.5, 75.5 74, 74 82 C 72.5 74, 70 71.5, 62 70 C 70 68.5, 72.5 66, 74 58 Z"
            fill="var(--t-warm)"
            {...stroke}
            strokeWidth={5}
          />
          <path d="M34 30 C 36 28, 38 27, 40 26" {...detail} />
        </>
      ) : null}
    </svg>
  );
}
