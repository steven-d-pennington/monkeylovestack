"use client";

import { useEffect, useRef } from "react";

/**
 * The mouse-reactive particle cloud behind the hero (Steven, 2026-12-23: "a really nifty
 * background that is reactive to my mouse, like a particle cloud"; picked from round 4,
 * D-011). Dots drift, link up, and push away from the pointer while linking to it.
 * Colors come from the CSS tokens. It pauses off screen, draws one still frame for
 * reduced motion, and never takes pointer events from the page.
 */

type Pointer = { x: number; y: number; active: boolean };

function token(el: Element, name: string) {
  return getComputedStyle(el).getPropertyValue(name).trim();
}

/** Tokens may be written as 3-digit hex; canvas wants six. */
function expandHex(hex: string) {
  const h = hex.replace("#", "");
  return `#${h.length === 3 ? h.replace(/./g, "$&$&") : h.slice(0, 6)}`;
}

/** A token color (6-digit hex from tokens.css) with an alpha, as 8-digit hex. */
function tint(hex: string, a: number) {
  const byte = Math.round(Math.max(0, Math.min(1, a)) * 255);
  return `${hex}${byte.toString(16).padStart(2, "0")}`;
}

export function Background() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const navy = expandHex(token(canvas, "--b-navy"));
    const cloud = expandHex(token(canvas, "--b-cloud"));

    const pointer: Pointer = { x: -9999, y: -9999, active: false };
    const eased = { x: 0, y: 0 };
    let width = 0;
    let height = 0;
    let dpr = 1;
    let frame = 0;
    let running = false;

    type Dot = { x: number; y: number; vx: number; vy: number; r: number };
    let dots: Dot[] = [];

    function resize() {
      const box = canvas!.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = box.width;
      height = box.height;
      canvas!.width = Math.max(1, Math.round(width * dpr));
      canvas!.height = Math.max(1, Math.round(height * dpr));
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      eased.x = width * 0.7;
      eased.y = height * 0.4;
      const count = Math.min(190, Math.round((width * height) / 6500));
        dots = Array.from({ length: count }, () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          r: 1.2 + Math.random() * 1.8,
        }));
    }

    function drawParticles() {
      ctx!.clearRect(0, 0, width, height);
      const reach = 200;
      for (const d of dots) {
        const dx = d.x - pointer.x;
        const dy = d.y - pointer.y;
        const dist = Math.hypot(dx, dy);
        if (pointer.active && dist < reach && dist > 0.01) {
          const push = (1 - dist / reach) * 1.6;
          d.vx += (dx / dist) * push * 0.12;
          d.vy += (dy / dist) * push * 0.12;
        }
        d.vx *= 0.97;
        d.vy *= 0.97;
        d.vx += (Math.random() - 0.5) * 0.02;
        d.vy += (Math.random() - 0.5) * 0.02;
        d.x += d.vx;
        d.y += d.vy;
        if (d.x < -10) d.x = width + 10;
        if (d.x > width + 10) d.x = -10;
        if (d.y < -10) d.y = height + 10;
        if (d.y > height + 10) d.y = -10;
      }
      const link = 120;
      for (let i = 0; i < dots.length; i++) {
        const a = dots[i];
        for (let j = i + 1; j < dots.length; j++) {
          const b = dots[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < link) {
            ctx!.strokeStyle = tint(navy, (1 - dist / link) * 0.26);
            ctx!.lineWidth = 1;
            ctx!.beginPath();
            ctx!.moveTo(a.x, a.y);
            ctx!.lineTo(b.x, b.y);
            ctx!.stroke();
          }
        }
        const toPointer = Math.hypot(a.x - pointer.x, a.y - pointer.y);
        if (pointer.active && toPointer < reach * 1.3) {
          ctx!.strokeStyle = tint(cloud, (1 - toPointer / (reach * 1.3)) * 0.7);
          ctx!.beginPath();
          ctx!.moveTo(a.x, a.y);
          ctx!.lineTo(pointer.x, pointer.y);
          ctx!.stroke();
        }
      }
      for (const d of dots) {
        const near = pointer.active ? Math.max(0, 1 - Math.hypot(d.x - pointer.x, d.y - pointer.y) / reach) : 0;
        ctx!.fillStyle = near > 0 ? tint(cloud, 0.5 + near * 0.5) : tint(navy, 0.5);
        ctx!.beginPath();
        ctx!.arc(d.x, d.y, d.r + near * 2, 0, Math.PI * 2);
        ctx!.fill();
      }
    }

    function loop() {
      const follow = 0.18;
      if (pointer.active) {
        eased.x += (pointer.x - eased.x) * follow;
        eased.y += (pointer.y - eased.y) * follow;
      }
      drawParticles();
      if (running) frame = requestAnimationFrame(loop);
    }

    function onMove(event: PointerEvent) {
      const box = canvas!.getBoundingClientRect();
      pointer.x = event.clientX - box.left;
      pointer.y = event.clientY - box.top;
      pointer.active = pointer.y > -60 && pointer.y < box.height + 60;
    }
    function onLeave() {
      pointer.active = false;
    }

    resize();
    if (reduce) {
      drawParticles();
    } else {
      const seen = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting && !running) {
          running = true;
          frame = requestAnimationFrame(loop);
        } else if (!entry.isIntersecting && running) {
          running = false;
          cancelAnimationFrame(frame);
        }
      });
      seen.observe(canvas);
      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerleave", onLeave);
      const onResize = () => resize();
      window.addEventListener("resize", onResize);
      return () => {
        running = false;
        cancelAnimationFrame(frame);
        seen.disconnect();
        window.removeEventListener("pointermove", onMove);
        document.removeEventListener("pointerleave", onLeave);
        window.removeEventListener("resize", onResize);
      };
    }
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="ds-bg-canvas" />;
}
