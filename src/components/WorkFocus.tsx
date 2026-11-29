"use client";

import { useEffect } from "react";

/**
 * When the work gallery is pinned and slides sideways, a keyboard user tabbing
 * to a card would land off-screen. This scrolls the page to the point where
 * that card is in view. It does nothing when the gallery is a plain list.
 */
export function WorkFocus({ sectionId }: { sectionId: string }) {
  useEffect(() => {
    const section = document.getElementById(sectionId);
    if (!section) return;
    const onFocus = (event: FocusEvent) => {
      const pin = section.querySelector<HTMLElement>(".work-pin");
      if (!pin || getComputedStyle(pin).position !== "sticky") return;
      const cards = [...section.querySelectorAll<HTMLElement>(".work-card")];
      const index = cards.findIndex((card) =>
        card.contains(event.target as Node),
      );
      if (index < 0 || cards.length < 2) return;
      // Matches the slide's animation-range: contain 5% to contain 95%.
      const travel = section.offsetHeight - window.innerHeight;
      const progress = 0.05 + (0.9 * index) / (cards.length - 1);
      window.scrollTo({
        top: section.offsetTop + travel * progress,
        behavior: "instant",
      });
    };
    section.addEventListener("focusin", onFocus);
    return () => section.removeEventListener("focusin", onFocus);
  }, [sectionId]);
  return null;
}
