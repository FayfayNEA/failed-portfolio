"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

/** A small seeded random, so each card's scribble comes out the same every time. */
function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * One quick, messy pen line round a card, the way someone would scribble a box round
 * something: it wanders off the edge and back, and goes round a bit more than once so
 * the ends overlap. Seeded per card so it holds still.
 */
export function sketchLoop(w: number, h: number, seed: number, rad = 0, o = 6, wild = 1) {
  const r = rng(seed);
  // `o`: how far it sits off the work, on average. `wild`: how much it wanders (1 = a quick scribble, lower = a steadier hand)
  const R = Math.max(0, Math.min(rad, w / 2, h / 2));
  const sw = w - 2 * R;
  const sh = h - 2 * R;
  const arc = (Math.PI / 2) * R;
  const P = 2 * (sw + sh) + 4 * arc;
  // A point on the card's rounded outline, `d` along it from the top-left, and the way out.
  const along = (d: number): [number, number, number, number] => {
    d = ((d % P) + P) % P;
    const segs: [number, (t: number) => [number, number, number, number]][] = [
      [sw, (t) => [R + t, 0, 0, -1]],
      [arc, (t) => corner(w - R, R, -Math.PI / 2 + t / Math.max(R, 1e-6))],
      [sh, (t) => [w, R + t, 1, 0]],
      [arc, (t) => corner(w - R, h - R, t / Math.max(R, 1e-6))],
      [sw, (t) => [w - R - t, h, 0, 1]],
      [arc, (t) => corner(R, h - R, Math.PI / 2 + t / Math.max(R, 1e-6))],
      [sh, (t) => [0, h - R - t, -1, 0]],
      [arc, (t) => corner(R, R, Math.PI + t / Math.max(R, 1e-6))],
    ];
    for (const [len, f] of segs) {
      if (d <= len) return f(d);
      d -= len;
    }
    return [R, 0, 0, -1];
  };
  const corner = (cx: number, cy: number, a: number): [number, number, number, number] => [
    cx + Math.cos(a) * R,
    cy + Math.sin(a) * R,
    Math.cos(a),
    Math.sin(a),
  ];
  // a slow wander in and out, plus a little jitter
  const f1 = 2 + r() * 2;
  const f2 = 5 + r() * 3;
  const p1 = r() * 6.28;
  const p2 = r() * 6.28;
  const start = r() * P;
  const run = P * (1 + (0.12 + r() * 0.08) * wild);
  const pts: [number, number][] = [];
  for (let d = 0; d <= run; d += 10) {
    const u = d / P;
    const [x, y, nx, ny] = along(start + d);
    const off = o + (Math.sin(u * 6.28 * f1 + p1) * 3 + Math.sin(u * 6.28 * f2 + p2) * 1.5 + (r() - 0.5) * 2 + u * 3) * wild;
    pts.push([x + nx * off, y + ny * off]);
  }
  // smooth through the points
  const q = (v: number) => v.toFixed(1);
  let d = `M${q(pts[0][0])} ${q(pts[0][1])}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const mx = (pts[i][0] + pts[i + 1][0]) / 2;
    const my = (pts[i][1] + pts[i + 1][1]) / 2;
    d += `Q${q(pts[i][0])} ${q(pts[i][1])} ${q(mx)} ${q(my)}`;
  }
  return d;
}

export function SketchFrame({ w, h, r, seed, at, on, reduce }: { w: number; h: number; r: number; seed: number; at: number; on: boolean; reduce: boolean }) {
  // hugs the card's own edge, wandering only a little either side of it
  const d = sketchLoop(w, h, seed, r, 0.5, 0.35);
  const shown = on || reduce;
  return (
    <svg aria-hidden className="pointer-events-none absolute left-0 top-0 overflow-visible" width={w} height={h}>
      <motion.path
        d={d}
        fill="none"
        stroke="#1c1b1a"
        strokeWidth={1.4}
        strokeOpacity={0.85}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={false}
        animate={{ pathLength: shown ? 1 : 0, opacity: shown ? 1 : 0 }}
        transition={reduce || !on ? { duration: 0 } : { pathLength: { duration: 0.45, delay: at, ease: [0.4, 0, 0.6, 1] }, opacity: { duration: 0.01, delay: at } }}
      />
    </svg>
  );
}

/**
 * A pen line through `pts`, drawn by hand: every point nudged a little, the line
 * smoothed through them, and, when it closes, running a little past where it began.
 */
export function sketchPath(pts: [number, number][], seed: number, jitter = 1.2, closed = true) {
  const r = rng(seed);
  const dense: [number, number][] = [];
  const all = closed ? [...pts, pts[0], pts[1]] : pts;
  for (let i = 0; i < all.length - 1; i++) {
    const [ax, ay] = all[i];
    const [bx, by] = all[i + 1];
    const n = Math.max(2, Math.round(Math.hypot(bx - ax, by - ay) / 9));
    // the overrun past the start only goes part way along the first edge
    const upto = closed && i === all.length - 2 ? Math.ceil(n * 0.3) : n;
    for (let k = 0; k < upto; k++) {
      const t = k / n;
      dense.push([ax + (bx - ax) * t + (r() - 0.5) * jitter * 2, ay + (by - ay) * t + (r() - 0.5) * jitter * 2]);
    }
  }
  const q = (v: number) => v.toFixed(1);
  let d = `M${q(dense[0][0])} ${q(dense[0][1])}`;
  for (let i = 1; i < dense.length - 1; i++) {
    const mx = (dense[i][0] + dense[i + 1][0]) / 2;
    const my = (dense[i][1] + dense[i + 1][1]) / 2;
    d += `Q${q(dense[i][0])} ${q(dense[i][1])} ${q(mx)} ${q(my)}`;
  }
  return d;
}

/**
 * Draws a pen loop round whatever it wraps, sized to it as it changes. `pill` rounds the
 * loop's ends fully, for pill-shaped controls.
 */
export function SketchAround({
  children,
  seed,
  pill = false,
  wild = 0.35,
  radius = 12,
  className = "",
}: {
  children: React.ReactNode;
  seed: number;
  pill?: boolean;
  wild?: number;
  /** Corner radius the loop follows, px (ignored for a pill). */
  radius?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [box, setBox] = useState<{ w: number; h: number } | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setBox({ w: el.offsetWidth, h: el.offsetHeight }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <span ref={ref} className={`relative inline-flex ${className}`}>
      {children}
      {box && (
        <svg aria-hidden className="pointer-events-none absolute left-0 top-0 overflow-visible" width={box.w} height={box.h}>
          <path
            d={sketchLoop(box.w, box.h, seed, pill ? box.h / 2 : radius, 0.5, wild)}
            fill="none"
            stroke="#1c1b1a"
            strokeWidth={1.4}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </span>
  );
}

/**
 * A hand-drawn chevron for carousels, drawn the way a pen does it: two strokes that don't
 * quite meet at the point, a little wobble, and a second lighter pass slightly off the first.
 */
export function HandChevron({ dir, className = "h-[18px] w-[14px]" }: { dir: "left" | "right"; className?: string }) {
  const flip = dir === "left" ? "translate(16 0) scale(-1 1)" : undefined;
  return (
    <svg aria-hidden viewBox="0 0 16 20" className={className} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <g transform={flip}>
        <path strokeWidth={1.9} d="M4.1 2.2C5.6 4.1 7.9 6.6 11.6 9.9" />
        <path strokeWidth={1.9} d="M12.1 9.4C9.4 12.1 7.1 14.6 4.3 17.9" />
        <path strokeWidth={0.9} strokeOpacity={0.45} d="M4.8 2.9C6.6 5.2 8.8 7.6 11.2 10.4C8.9 12.7 6.6 15.2 4.9 17.2" />
      </g>
    </svg>
  );
}
