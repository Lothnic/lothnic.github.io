"use client";

import { useEffect, useRef } from "react";

const PERIOD = 3.4; // seconds between flashes
const SPREAD = 0.09; // how far each one's own rhythm strays from that
const COUPLING = 0.42; // how strongly each one leans toward the group's rhythm
const STARTLE = 110; // px around the pointer that scatters them
const COLUMN = 380; // px either side of the centre that belongs to the text
const ROOMY = 980; // px of width from which there is space beside the text

type Firefly = { x: number; y: number; vx: number; vy: number; wander: number; phase: number; pace: number };

/** Quick to light, slow to fade. `phase` is in turns. */
function glow(phase: number) {
  const p = phase - Math.floor(phase);
  return p < 0.1 ? p / 0.1 : Math.exp(-(p - 0.1) * 6.5);
}

/**
 * Fireflies above the text. They start out of step and nudge each other into
 * rhythm (the Kuramoto model). The pointer scatters the ones near it. CSS hides
 * them by day, which also stops the animation.
 */
export function Fireflies() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sprite = document.createElement("canvas");
    let flies: Firefly[] = [];
    let w = 0;
    let h = 0;
    let raf = 0;
    let before = 0;

    const paintSprite = () => {
      const color = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();
      sprite.width = sprite.height = 64;
      const s = sprite.getContext("2d");
      if (!s) return;
      const light = s.createRadialGradient(32, 32, 0, 32, 32, 30);
      // Two-digit suffixes are alpha: a bright point, then light that falls off softly.
      const stops = [[0, "ff"], [0.1, "ff"], [0.17, "40"], [0.35, "1c"], [0.6, "08"], [1, "00"]] as const;
      for (const [at, alpha] of stops) light.addColorStop(at, `${color}${alpha}`);
      s.fillStyle = light;
      s.fillRect(0, 0, 64, 64);
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      // On a phone they have to share the space with the text, so they stay faint.
      const strength = w < ROOMY ? 0.4 : 1;
      for (const f of flies) {
        ctx.globalAlpha = strength * (0.1 + 0.85 * glow(f.phase));
        ctx.drawImage(sprite, f.x - 16, f.y - 16, 32, 32);
      }
    };

    const step = (now: number) => {
      const dt = Math.min((now - before) / 1000, 0.05);
      before = now;

      let sin = 0;
      let cos = 0;
      for (const f of flies) {
        sin += Math.sin(f.phase * Math.PI * 2);
        cos += Math.cos(f.phase * Math.PI * 2);
      }
      const pull = Math.hypot(sin, cos) / flies.length;
      const mean = Math.atan2(sin, cos);

      for (const f of flies) {
        const lean = COUPLING * pull * Math.sin(mean - f.phase * Math.PI * 2);
        f.phase += (f.pace + lean / (Math.PI * 2)) * dt;
        f.wander += (Math.random() - 0.5) * 3 * dt;
        f.vx += (Math.cos(f.wander) * 9 - f.vx) * dt;
        f.vy += (Math.sin(f.wander) * 6 - f.vy) * dt;
        f.x += f.vx * dt;
        f.y += f.vy * dt;
        const side = f.x < w / 2 ? -1 : 1;
        if (w >= ROOMY && Math.abs(f.x - w / 2) < COLUMN) f.vx += side * 60 * dt;
        if (f.x < -16) f.x = w + 16;
        if (f.x > w + 16) f.x = -16;
        if (f.y < 8) f.vy += 24 * dt;
        if (f.y > h * 0.8) f.vy -= 24 * dt;
      }
      draw();
      raf = requestAnimationFrame(step);
    };

    const run = () => {
      cancelAnimationFrame(raf);
      if (still.matches) return draw();
      before = performance.now();
      raf = requestAnimationFrame(step);
    };

    const resize = () => {
      const width = canvas.clientWidth;
      if (!width) return; // hidden, because it is day
      paintSprite();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const count = Math.round(Math.min(10, Math.max(5, width / 130)));
      const room = width >= ROOMY ? width / 2 - COLUMN : width / 2;
      h = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = h * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      if (flies.length !== count) {
        flies = Array.from({ length: count }, () => ({
          x: Math.random() < 0.5 ? Math.random() * room : width - Math.random() * room,
          y: h * (0.05 + Math.random() * 0.7),
          vx: 0,
          vy: 0,
          wander: Math.random() * Math.PI * 2,
          phase: Math.random(),
          pace: (1 + (Math.random() * 2 - 1) * SPREAD) / PERIOD,
        }));
      } else if (w) {
        for (const f of flies) f.x *= width / w;
      }
      w = width;
      draw();
    };

    const startle = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      const px = event.clientX - box.left;
      const py = event.clientY - box.top;
      for (const f of flies) {
        const away = Math.hypot(f.x - px, f.y - py);
        if (away > STARTLE || away === 0) continue;
        if (Math.hypot(f.vx, f.vy) < 30) f.phase = Math.random();
        f.vx = ((f.x - px) / away) * 70;
        f.vy = ((f.y - py) / away) * 45;
      }
    };

    const seen = new IntersectionObserver(([entry]) => (entry.isIntersecting ? run() : cancelAnimationFrame(raf)));
    const size = new ResizeObserver(resize);

    resize();
    seen.observe(canvas);
    size.observe(canvas);
    still.addEventListener("change", run);
    if (!still.matches) window.addEventListener("pointermove", startle, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      seen.disconnect();
      size.disconnect();
      still.removeEventListener("change", run);
      window.removeEventListener("pointermove", startle);
    };
  }, []);

  return <canvas ref={ref} className="fireflies" aria-hidden="true" />;
}
