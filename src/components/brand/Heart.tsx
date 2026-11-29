import { useId } from "react";

/**
 * The studio's circuit heart from the Monkey heart family sheet: one heart
 * shape, a thick navy outline, a blue fill and the circuit lines inside.
 * Redrawn as SVG from the mockup sheet; final artwork is still open.
 */
export function Heart({ className = "", title, draw = false }: { className?: string; title?: string; draw?: boolean }) {
  const id = useId();
  const fill = `${id}-fill`;
  return (
    <svg
      viewBox="0 0 120 108"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <defs>
        <linearGradient id={fill} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: "var(--t-heart-top)" }} />
          <stop offset="1" style={{ stopColor: "var(--t-heart-bottom)" }} />
        </linearGradient>
      </defs>
      <path
        d="M60 100 C 34 82, 8 62, 8 36 C 8 18, 21 7, 36 7 C 47 7, 55 13, 60 22 C 65 13, 73 7, 84 7 C 99 7, 112 18, 112 36 C 112 62, 86 82, 60 100 Z"
        fill={`url(#${fill})`}
        stroke="var(--t-brand-navy)"
        strokeWidth="8"
        strokeLinejoin="round"
      />
      <path
        d="M24 24 C 28 18, 35 16, 41 17"
        fill="none"
        stroke="var(--t-heart-shine)"
        strokeWidth="5"
        strokeLinecap="round"
        opacity="0.85"
      />
      <g
        className={draw ? "heart-circuit-draw" : undefined}
        fill="none"
        stroke="var(--t-heart-line)"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path pathLength={1} d="M30 44 H 48 L 60 56 V 80" />
        <path pathLength={1} d="M60 56 L 74 42 H 90" />
        <path pathLength={1} d="M36 62 H 50 L 60 72" />
      </g>
      <g className={draw ? "heart-nodes-draw" : undefined} fill="var(--t-heart-bottom)" stroke="var(--t-heart-line)" strokeWidth="3.2">
        <circle cx="27" cy="44" r="4.4" />
        <circle cx="93" cy="42" r="4.4" />
        <circle cx="33" cy="62" r="4.4" />
        <circle cx="60" cy="83" r="4.4" />
      </g>
    </svg>
  );
}
