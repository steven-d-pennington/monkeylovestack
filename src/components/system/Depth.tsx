"use client";

import { useEffect, useRef } from "react";

/**
 * The "depth" background: the hero's pieces float at different depths and lean toward
 * the pointer. It writes eased --px and --py (-1 to 1) on the hero; CSS does the rest
 * (`.ds-depth-*` in motion.css). Still for reduced motion.
 */
export function Depth() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const hero = ref.current?.closest<HTMLElement>(".ds-hero");
    if (!hero || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const target = { x: 0, y: 0 };
    const now = { x: 0, y: 0 };
    let frame = 0;
    const onMove = (event: PointerEvent) => {
      const box = hero.getBoundingClientRect();
      if (event.clientY < box.top || event.clientY > box.bottom) return;
      target.x = ((event.clientX - box.left) / box.width) * 2 - 1;
      target.y = ((event.clientY - box.top) / box.height) * 2 - 1;
    };
    const tick = () => {
      now.x += (target.x - now.x) * 0.08;
      now.y += (target.y - now.y) * 0.08;
      hero.style.setProperty("--px", now.x.toFixed(4));
      hero.style.setProperty("--py", now.y.toFixed(4));
      frame = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    frame = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <span ref={ref} className="ds-depth-layer" aria-hidden="true">
      <span className="ds-depth-chip ds-depth-1">
        <span className="ds-depth-dot" /> New order
      </span>
      <span className="ds-depth-chip ds-depth-2">
        <span className="ds-depth-dot ds-depth-dot-warm" /> Booking confirmed
      </span>
      <span className="ds-depth-chip ds-depth-3">
        <span className="ds-depth-dot" /> Invoice sent automatically
      </span>
      <span className="ds-depth-orb ds-depth-4" />
      <span className="ds-depth-orb ds-depth-5" />
      <span className="ds-depth-heart ds-depth-6">♥</span>
    </span>
  );
}
