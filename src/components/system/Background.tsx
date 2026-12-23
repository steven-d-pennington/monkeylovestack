"use client";

import { useEffect, useRef } from "react";

/**
 * Mouse-reactive hero backgrounds (Steven, 2026-12-23: "a really nifty background that
 * is reactive to my mouse, like a particle cloud"). One canvas, four looks:
 *   particles  a drifting constellation; dots near the pointer push away and link to it
 *   circuit    a dot grid that swells and lights blue under the pointer, with signals running along it
 *   aurora     soft clouds of the brand colors; one follows the pointer
 *   waves      contour lines that bend around the pointer
 * Colors come from the CSS tokens. It pauses off screen, draws one still frame for
 * reduced motion, and never takes pointer events from the page.
 */
export type BackgroundMode = "particles" | "circuit" | "aurora" | "waves";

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

export function Background({ mode }: { mode: BackgroundMode }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const navy = expandHex(token(canvas, "--b-navy"));
    const cloud = expandHex(token(canvas, "--b-cloud"));
    const light = expandHex(token(canvas, "--b-cloud-light"));
    const peach = expandHex(token(canvas, "--b-peach"));
    const sky = expandHex(token(canvas, "--b-sky"));

    const pointer: Pointer = { x: -9999, y: -9999, active: false };
    const eased = { x: 0, y: 0 };
    let width = 0;
    let height = 0;
    let dpr = 1;
    let frame = 0;
    let running = false;
    let t = 0;

    type Dot = { x: number; y: number; vx: number; vy: number; r: number };
    let dots: Dot[] = [];
    let signals: { x: number; y: number; dx: number; dy: number; life: number }[] = [];

    function resize() {
      const box = canvas!.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = box.width;
      height = box.height;
      const scale = mode === "aurora" ? 0.25 : 1;
      canvas!.width = Math.max(1, Math.round(width * dpr * scale));
      canvas!.height = Math.max(1, Math.round(height * dpr * scale));
      ctx!.setTransform(dpr * scale, 0, 0, dpr * scale, 0, 0);
      eased.x = width * 0.7;
      eased.y = height * 0.4;
      if (mode === "particles") {
        const count = Math.min(190, Math.round((width * height) / 6500));
        dots = Array.from({ length: count }, () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          r: 1.2 + Math.random() * 1.8,
        }));
      }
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

    function drawCircuit() {
      ctx!.clearRect(0, 0, width, height);
      const gap = 28;
      const reach = 150;
      for (let y = gap / 2; y < height; y += gap) {
        for (let x = gap / 2; x < width; x += gap) {
          const dist = Math.hypot(x - eased.x, y - eased.y);
          const near = pointer.active ? Math.max(0, 1 - dist / reach) : 0;
          const wave = (Math.sin(x * 0.02 + y * 0.015 + t * 1.2) + 1) / 2;
          const ox = near > 0 ? ((x - eased.x) / (dist || 1)) * near * 8 : 0;
          const oy = near > 0 ? ((y - eased.y) / (dist || 1)) * near * 8 : 0;
          ctx!.fillStyle = near > 0.05 ? tint(cloud, 0.25 + near * 0.75) : tint(navy, 0.16 + wave * 0.14);
          ctx!.beginPath();
          ctx!.arc(x + ox, y + oy, 1.3 + near * 3.2, 0, Math.PI * 2);
          ctx!.fill();
        }
      }
      if (!reduce && Math.random() < 0.16 && signals.length < 26) {
        const horizontal = Math.random() < 0.5;
        const sx = Math.floor((Math.random() * width) / gap) * gap + gap / 2;
        const sy = Math.floor((Math.random() * height) / gap) * gap + gap / 2;
        signals.push({ x: sx, y: sy, dx: horizontal ? (Math.random() < 0.5 ? 2 : -2) : 0, dy: horizontal ? 0 : Math.random() < 0.5 ? 2 : -2, life: 160 });
      }
      ctx!.lineWidth = 2;
      ctx!.lineCap = "round";
      signals = signals.filter((s) => s.life > 0);
      for (const s of signals) {
        s.x += s.dx;
        s.y += s.dy;
        s.life -= 1;
        if (s.life % 28 === 0 && Math.random() < 0.5) {
          [s.dx, s.dy] = s.dx !== 0 ? [0, Math.random() < 0.5 ? 2 : -2] : [Math.random() < 0.5 ? 2 : -2, 0];
        }
        const alpha = Math.min(1, s.life / 40) * 0.9;
        ctx!.strokeStyle = tint(light, alpha);
        ctx!.beginPath();
        ctx!.moveTo(s.x, s.y);
        ctx!.lineTo(s.x - s.dx * 14, s.y - s.dy * 14);
        ctx!.stroke();
      }
    }

    function drawAurora() {
      ctx!.clearRect(0, 0, width, height);
      const blobs: [number, number, number, string, number][] = [
        [eased.x, eased.y, Math.max(width, height) * 0.32, light, 0.55],
        [width * (0.55 + Math.sin(t * 0.3) * 0.12), height * (0.25 + Math.cos(t * 0.4) * 0.15), width * 0.3, sky, 0.7],
        [width * (0.85 + Math.cos(t * 0.25) * 0.08), height * (0.75 + Math.sin(t * 0.35) * 0.12), width * 0.26, peach, 0.55],
        [width * (0.3 + Math.sin(t * 0.2) * 0.1), height * (0.9 + Math.cos(t * 0.3) * 0.08), width * 0.22, cloud, 0.25],
      ];
      for (const [x, y, r, color, alpha] of blobs) {
        const g = ctx!.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, tint(color, alpha));
        g.addColorStop(1, tint(color, 0));
        ctx!.fillStyle = g;
        ctx!.fillRect(0, 0, width, height);
      }
    }

    function drawWaves() {
      ctx!.clearRect(0, 0, width, height);
      const gap = 22;
      const reach = 160;
      ctx!.lineWidth = 1.2;
      for (let base = -gap; base < height + gap; base += gap) {
        ctx!.beginPath();
        let hot = 0;
        for (let x = 0; x <= width; x += 8) {
          let y = base + Math.sin(x * 0.006 + base * 0.03 + t * 0.8) * 10 + Math.sin(x * 0.013 - t * 0.5) * 4;
          if (pointer.active) {
            const dx = x - eased.x;
            const dy = y - eased.y;
            const dist = Math.hypot(dx, dy);
            if (dist < reach) {
              const f = Math.pow(1 - dist / reach, 2);
              y += (dy >= 0 ? 1 : -1) * f * 34;
              hot = Math.max(hot, f);
            }
          }
          if (x === 0) ctx!.moveTo(x, y);
          else ctx!.lineTo(x, y);
        }
        ctx!.strokeStyle = hot > 0.05 ? tint(cloud, 0.18 + hot * 0.5) : tint(navy, 0.16);
        ctx!.stroke();
      }
    }

    const draw = { particles: drawParticles, circuit: drawCircuit, aurora: drawAurora, waves: drawWaves }[mode];

    function loop() {
      t += 1 / 60;
      const follow = mode === "aurora" ? 0.05 : 0.18;
      if (pointer.active) {
        eased.x += (pointer.x - eased.x) * follow;
        eased.y += (pointer.y - eased.y) * follow;
      }
      draw();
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
      draw();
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
  }, [mode]);

  return <canvas ref={ref} aria-hidden="true" className={`ds-bg-canvas ds-bg-${mode}`} />;
}
