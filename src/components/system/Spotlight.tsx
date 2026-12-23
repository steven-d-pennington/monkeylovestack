"use client";

import type { ReactNode } from "react";

/**
 * Cards that carry a soft light which follows the pointer (`.ds-spot` in motion.css).
 * One listener on the list; each card reads its own --mx and --my.
 */
export function Spotlight({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <ul
      className={className}
      onPointerMove={(event) => {
        const card = (event.target as HTMLElement).closest<HTMLElement>(".ds-spot");
        if (!card) return;
        const box = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${event.clientX - box.left}px`);
        card.style.setProperty("--my", `${event.clientY - box.top}px`);
      }}
    >
      {children}
    </ul>
  );
}
