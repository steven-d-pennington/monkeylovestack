/**
 * The circuit heart drawn with plain color values, for generated images
 * (share image, app icon), where CSS variables do not exist. Same paths as
 * src/components/brand/Heart.tsx.
 */
export type HeartColors = { navy: string; top: string; bottom: string; line: string; shine: string };

export function ShareHeart({ size, colors }: { size: number; colors: HeartColors }) {
  return (
    <svg width={size} height={(size * 108) / 120} viewBox="0 0 120 108">
      <defs>
        <linearGradient id="share-heart" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={colors.top} />
          <stop offset="1" stopColor={colors.bottom} />
        </linearGradient>
      </defs>
      <path
        d="M60 100 C 34 82, 8 62, 8 36 C 8 18, 21 7, 36 7 C 47 7, 55 13, 60 22 C 65 13, 73 7, 84 7 C 99 7, 112 18, 112 36 C 112 62, 86 82, 60 100 Z"
        fill="url(#share-heart)"
        stroke={colors.navy}
        strokeWidth="8"
        strokeLinejoin="round"
      />
      <path d="M24 24 C 28 18, 35 16, 41 17" fill="none" stroke={colors.shine} strokeWidth="5" strokeLinecap="round" opacity="0.85" />
      <g fill="none" stroke={colors.line} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M30 44 H 48 L 60 56 V 80" />
        <path d="M60 56 L 74 42 H 90" />
        <path d="M36 62 H 50 L 60 72" />
      </g>
      <g fill={colors.bottom} stroke={colors.line} strokeWidth="3.2">
        <circle cx="27" cy="44" r="4.4" />
        <circle cx="93" cy="42" r="4.4" />
        <circle cx="33" cy="62" r="4.4" />
        <circle cx="60" cy="83" r="4.4" />
      </g>
    </svg>
  );
}

export function heartColors(token: (name: string) => string): HeartColors {
  return {
    navy: token("brand-navy"),
    top: token("heart-top"),
    bottom: token("heart-bottom"),
    line: token("heart-line"),
    shine: token("heart-shine"),
  };
}
