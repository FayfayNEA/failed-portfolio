"use client";

import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion, useTransform, type MotionValue } from "framer-motion";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { INK_DARK } from "@/components/graffiti-tag";
import type { FolderProject } from "@/components/screen-print-home";
import { ProjectCard } from "@/components/project-card";
import { SketchFrame } from "@/components/sketch-frame";

const EASE = [0.22, 0.8, 0.24, 1] as const;

/* ── The signature ──────────────────────────────────────────────────────── */
/**
 * Failenn's signature, traced from the scan (1920px square), stroke by stroke
 * in the order it's signed. `w` is pen weight: the long hairlines are lighter
 * than the letters.
 */
const STROKES: { d: string; w: number }[] = [
  // tick and dot above
  { d: "M 885 618 C 930 555 990 480 1043 410", w: 1 },
  { d: "M 918 630 L 938 655", w: 0.8 },
  // the big looped stroke, up the left and back down the right
  {
    d:
      "M 230 1712 C 185 1755 115 1770 118 1705 C 125 1600 290 1390 470 1170 C 700 890 1010 530 1230 290 " +
      "C 1300 215 1355 150 1392 128 C 1405 150 1380 210 1330 285 C 1220 450 1060 600 940 700 C 860 770 790 850 730 915",
    w: 0.55,
  },
  // crossbar
  { d: "M 560 1008 C 660 935 800 845 990 752", w: 1 },
  // a
  { d: "M 952 990 C 925 958 878 975 873 1012 C 868 1042 905 1042 928 1012 C 942 994 950 984 953 984 C 951 1010 956 1030 978 1030", w: 1 },
  // y and its long descender loop
  { d: "M 1035 990 C 1045 1010 1060 1025 1085 1030", w: 1 },
  {
    d:
      "M 1215 815 C 1195 880 1150 960 1090 1030 C 980 1140 800 1300 640 1420 C 590 1460 545 1475 545 1468 " +
      "C 600 1400 760 1240 900 1120 C 940 1085 980 1060 1000 1045",
    w: 0.8,
  },
  // aun
  {
    d:
      "M 1150 1000 C 1125 985 1100 1005 1105 1030 C 1110 1045 1135 1035 1150 1010 C 1152 1025 1160 1040 1175 1035 " +
      "C 1185 1020 1190 1005 1195 995 C 1192 1020 1198 1040 1215 1035 C 1230 1025 1240 1005 1245 995 " +
      "C 1245 1020 1250 1040 1265 1040 C 1290 1035 1300 1010 1310 1000 C 1320 1015 1325 1030 1335 1035 " +
      "C 1350 1020 1365 1005 1380 1005 C 1395 1010 1400 1035 1420 1040 C 1440 1042 1455 1050 1462 1068",
    w: 1,
  },
  // underlines
  { d: "M 870 1103 C 900 1118 940 1127 990 1128 L 1345 1140", w: 0.55 },
  { d: "M 1330 1082 C 1400 1072 1480 1078 1540 1102", w: 1 },
];
const SIG = STROKES.map((s) => s.d).join(" ");
/** The signature's box inside the scan. */
const BOX = { x: 100, y: 110, w: 1460, h: 1680 };
/** Pen weights in scan units, at w = 1. */
const INK_W = 26;
const HAZE_W = 80;

/** The spray can art. Its nozzle tip sits this far into the image, as a share of its size. */
const CAN_SRC = "/intro/spray-can.png";
const CAN_H = 92;
const CAN_ASPECT = 110 / 300;
const CAN_NOZZLE = { x: 0.536, y: 0.004 };

type SigFrame = { ox: number; oy: number; k: number };

/* ── The script ─────────────────────────────────────────────────────────── */
// 0 spray · 1 breaks and falls · 2 walks in · 3 puts pieces back (and fails)
// 4 waves hello · 5 the rest falls away as she hauls the work in (thumbs up)
// 6 hand out, smiling · 7 how she thinks · 8 how she designs
// 9 leans in and waves · 10 stands there, swaying
const FINAL = 10;
/** At the end, how far above the bottom of the page her feet sit, px. */
const END_FEET = 28;
// Step 2 (walking in) is timed from the distance; step 3 (the cleanup) ends itself.
/** While you put the signature back, how long you can leave it before the intro moves on. */
const PUZZLE_IDLE_MS = 8000;
const HOLD_MS = [0, 5000, 0, 0, 2400, 3300, 3000, 4600, 5200, 2600];
const LINES: Record<number, string> = {
  4: "oh. hey, i'm failenn.",
  5: "i'm the founding product designer at very.",
  6: "i'm always chasing big ideas.",
  7: "i take how buddhism maps human consciousness and put it into the language of ai.",
  8: "and i use the natural world to design interfaces that feel seamless and three-dimensional.",
  9: "i hope you enjoy my portfolio.",
};
/**
 * She doesn't walk in from the edge: a door draws itself on the wall behind the
 * rubble, swings open, and she steps out of it to the pile. Door size and how
 * far she steps out are in rig px.
 */
const DOOR_W = 82;
const DOOR_H = 188;
const DOOR_OPEN_S = 0.55;
/** How long the can takes to spray the door on, and when it starts after the break. */
const DOOR_SPRAY_S = 1.4;
const DOOR_SPRAY_AT = 2.1;
/** Where she stands before the haul if the cleanup never ran, rig px right of her spot. */
const HAUL_BACK = 150;
/** The door opening: she's already squatting for the first piece as it swings. */
const STEP2_S = 0.5;
/**
 * The haul, from the second take. She leans back on the chains in place (2:25.2–2:30),
 * walks backward to her spot at her real pace (2:31.75–2:32.6, one stride, looping),
 * and turns to face you (2:32.7–2:33.8), still drifting left as she turns.
 */
/** One pull, start to finish, as filmed: she leans all the way back, then hops upright. */
const PULL_SEQ = Array.from({ length: 59 }, (_, i) => i);
const PULL_FPS = 14;
const PULL_S = PULL_SEQ.length / PULL_FPS;
/** How far right of her spot she leans back, so the thumbs up lands right where the pull leaves her, rig px. */
const PULL_END = 10.5;
/** The cards creep in a little as she walks back taking up the slack. */
const WALK_PULL = 0.02;
const WALKBACK_PX = 88.2;
/** The walk is cut at 15fps: an even two frames of the 30fps video each, so it never judders. */
const WALK_FPS = 15;
/** She walks back faster than filmed. Her steps keep pace, since the walk's frame follows the distance. */
const WALK_SPEED = 1.5;
/** Two thumbs up straight out of the pull: the clip, then a short beat on it. */
const THUMBS_S = 10 / 12 + 0.2;
/**
 * Her fists frame by frame in the lean and the walk, from her feet, rig px across and
 * up, traced from the footage. The chains are held at exactly these points.
 */
const PULL_HANDS: [number, number][] = [[30.9, 108.5], [31.6, 108.7], [33.1, 109.3], [35.4, 110.0], [36.9, 110.7], [37.2, 111.3], [36.9, 111.0], [36.7, 110.0], [36.9, 108.8], [40.4, 106.0], [44.6, 103.8], [48.7, 104.7], [49.7, 111.5], [50.2, 119.7], [48.4, 125.0], [46.2, 127.5], [44.4, 130.5], [42.9, 133.0], [39.4, 131.7], [33.9, 127.5], [25.7, 123.2], [20.4, 119.1], [32.4, 125.3], [15.9, 111], [12.8, 107], [15.2, 111], [14.9, 107], [28.2, 100.5], [31.7, 106.0], [31.7, 106.5], [31.4, 107.7], [30.7, 107.5], [29.6, 108.5], [28.7, 109.2], [27.9, 111.5], [27.6, 112.5], [27.4, 113.2], [27.4, 113.5], [27.4, 113.8], [27.4, 114.2], [27.6, 114.5], [27.6, 115.2], [27.2, 115.3], [26.4, 115.3], [25.2, 115.0], [24.1, 114.8], [22.9, 114.7], [22.2, 114.5], [21.7, 114.7], [21.4, 115.5], [21.2, 117.0], [21.4, 119.7], [22.1, 123.5], [23.6, 127.3], [24.9, 129.2], [26.9, 129.0], [27.1, 125.5], [29.1, 121.2], [29.2, 117.8]];
/** Her free hand through the wave (the other one waves), found by skin colour in each frame, rig px. */
const HELLO_HANDS: [number, number][] = [[8, 81], [7, 83], [8, 83], [7, 83], [1, 81], [-1, 80], [-3, 79], [-3, 79], [-2, 79], [-2, 79], [-2, 79], [-2, 80], [-2, 79], [-2, 79], [-2, 80], [-2, 80], [-2, 80], [-3, 80], [-3, 80], [-3, 80], [-3, 80], [-3, 80], [-3, 80], [-3, 80], [-3, 80], [-3, 80], [-3, 80], [-3, 80], [-3, 80], [-3, 80], [-4, 80]];
/** Her front hand through the turn, as the chains drop. */
const TURN_HANDS: [number, number][] = [[21.5, 74.3], [21.5, 74.3], [21.5, 74.3], [29.8, 73.5], [10.7, 73.4], [23.7, 83.2], [22.5, 85.0], [21.4, 85.6], [21.4, 84.4], [21.9, 82.4], [22.9, 82.1], [25.2, 80.2]];
/** Her front hand through the walk, found by skin colour in each frame. */
const WALK_HANDS: [number, number][] = [[27.6, 87.7], [22.1, 82.7], [11.9, 75.8], [-0.2, 73.8], [-11.9, 75.1], [19.8, 90.9], [19.8, 90.9], [19.8, 90.9], [25.6, 89.4]];
/** Her fists, where the chains start, from her feet: rig px across and up. */
const HANDS: Partial<Record<Pose, [number, number]>> = { pull: [30, 112], walkback: [26, 80], turn: [18, 80] };
const HANDS_DOWN: [number, number] = [18, 80];
/** After the wave: a beat, then the can sprays the chains out from her hands. */
const CHAIN_AT = 0.25;
/** Partway through the wave she moves on to "let me show you some of my work." */
const WAVE_SAY_S = 1.4;
const CHAIN_SPRAY_S = 1.6;
/** Where she walks up to the pile, as a share of the page width. */
/** Where across the signature the pieces lean as they fall, so they heap in one place. */
const PILE_LEAN = 0.4;

/* ── Pieces ─────────────────────────────────────────────────────────────── */
/** Small seeded random, so the break is the same on every visit. */
function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** One fragment of a stroke, in scan units: which stroke, where along it, and points along it from its middle. */
type Piece = { stroke: number; start: number; len: number; mx: number; my: number; pts: { x: number; y: number }[] };

/** Cut every stroke into ragged lengths along its own line, so the breaks follow the writing. */
function cutPieces(paths: SVGPathElement[]): Piece[] {
  const r = rng(11);
  const out: Piece[] = [];
  paths.forEach((p, stroke) => {
    const total = p.getTotalLength();
    let at = 0;
    while (at < total - 1) {
      let len = 130 + r() * 170;
      if (total - (at + len) < 70) len = total - at; // no slivers at the end
      const m = p.getPointAtLength(at + len / 2);
      const pts = Array.from({ length: 9 }, (_, j) => {
        const q = p.getPointAtLength(at + (len * j) / 8);
        return { x: q.x - m.x, y: q.y - m.y };
      });
      out.push({ stroke, start: at, len, mx: m.x, my: m.y, pts });
      at += len;
    }
  });
  return out;
}

/* ── Physics ────────────────────────────────────────────────────────────── */
// Each piece is a small rigid body: gravity, bounces off the ground, the sides
// and each other with friction and spin, and a squash that springs back.
const GRAVITY = 1900; // px/s²
const BOUNCE = 0.12;
const FRICTION = 0.6;
const SQUASH_K = 340; // spring stiffness of the squash
const SQUASH_C = 13; // and its damping, low enough to jiggle
const STEP = 1 / 240;
/** How close to its spot a dropped piece has to be to snap back in, px. */
const SNAP = 40;

/** wall: still on the wall · free: physics · carried: in the figure's hand · fly: thrown back up · home: back on the wall · gone: off screen */
type Mode = "wall" | "free" | "carried" | "fly" | "home" | "gone";

type Body = {
  x: number;
  y: number;
  a: number;
  vx: number;
  vy: number;
  w: number;
  /** Outline points around the center, stage px, unrotated. */
  pts: { x: number; y: number }[];
  I: number;
  rad: number;
  p0x: number;
  p0y: number;
  delay: number;
  mode: Mode;
  kick: { vx: number; vy: number; w: number };
  /** Squash: >0 flattened against the contact, <0 stretched. axis 0 = floor, 1 = side wall. */
  sq: number;
  sqv: number;
  axis: 0 | 1;
  /** Where the squash is anchored, relative to the center. */
  ax: number;
  ay: number;
  pressed: boolean;
  touching: boolean;
  /** Resting pieces go to sleep so the pile holds still instead of buzzing. */
  rest: number;
  asleep: boolean;
  /** When it first came to rest against something since it was last woken, or -1. */
  landed: number;
  fly?: { x0: number; y0: number; a0: number; a1: number; t0: number; dur: number; arc: number };
};

type Drag = { i: number; ox: number; oy: number; px: number; py: number; vx: number; vy: number; t: number };

function makeBodies(pieces: Piece[], sig: SigFrame): Body[] {
  const r = rng(29);
  // Everything leans toward the middle as it lets go, so it lands in one heap.
  const mid = sig.ox + (BOX.x + BOX.w * PILE_LEAN) * sig.k;
  return pieces.map((p) => {
    const rad = Math.max(1.6, (INK_W * STROKES[p.stroke].w * sig.k) / 2);
    const pts = p.pts.map((q) => ({ x: q.x * sig.k, y: q.y * sig.k }));
    const I = pts.reduce((acc, q) => acc + q.x * q.x + q.y * q.y, 0) / pts.length + rad * rad + 30;
    const p0x = sig.ox + p.mx * sig.k;
    const p0y = sig.oy + p.my * sig.k;
    return {
      x: p0x,
      y: p0y,
      a: 0,
      vx: 0,
      vy: 0,
      w: 0,
      pts,
      I,
      rad,
      p0x,
      p0y,
      // The bottom of the signature lets go first, then it spreads upward.
      delay: 0.2 + (1 - (p.my - BOX.y) / BOX.h) * 1.8 + r() * 0.7,
      mode: "wall",
      kick: { vx: (mid - p0x) * 1.1 + (r() - 0.5) * 120, vy: -r() * 80, w: (r() - 0.5) * 8 },
      sq: 0,
      sqv: 0,
      axis: 0,
      ax: 0,
      ay: 0,
      pressed: false,
      touching: false,
      rest: 0,
      asleep: false,
      landed: -1,
    };
  });
}

/** Outline points in stage px at the body's current spin. */
function worldPts(b: Body) {
  const c = Math.cos(b.a);
  const s = Math.sin(b.a);
  return b.pts.map((q) => ({ x: b.x + c * q.x - s * q.y, y: b.y + s * q.x + c * q.y }));
}

/** Rotated outline extremes relative to the center. */
function extent(b: Body) {
  const c = Math.cos(b.a);
  const s = Math.sin(b.a);
  let minX = Infinity, maxX = -Infinity, maxY = -Infinity, lowX = 0;
  for (const q of b.pts) {
    const wx = c * q.x - s * q.y;
    const wy = s * q.x + c * q.y;
    if (wx < minX) minX = wx;
    if (wx > maxX) maxX = wx;
    if (wy > maxY) {
      maxY = wy;
      lowX = wx;
    }
  }
  return { minX: minX - b.rad, maxX: maxX + b.rad, maxY: maxY + b.rad, lowX };
}

/** Hit with an impact speed: the squash spring gets a shove proportional to it. */
function thump(b: Body, speed: number, axis: 0 | 1, ax: number, ay: number) {
  // Only a real slam squashes. A piece landing from a fall just lands, no wobble.
  if (speed < 1400) return;
  b.axis = axis;
  b.ax = ax;
  b.ay = ay;
  b.sqv += Math.min(speed, 2400) * 0.0075;
}

const MAX_V = 3600;
const MAX_W = 30;

function stepBody(b: Body, dt: number, ground: number, W: number) {
  b.vy += GRAVITY * dt;
  const v = Math.hypot(b.vx, b.vy);
  if (v > MAX_V) {
    b.vx *= MAX_V / v;
    b.vy *= MAX_V / v;
  }
  b.w = Math.max(-MAX_W, Math.min(MAX_W, b.w));
  b.x += b.vx * dt;
  b.y += b.vy * dt;
  b.a += b.w * dt;

  // Floor: find the lowest point and push back with an impulse at it.
  const c = Math.cos(b.a);
  const s = Math.sin(b.a);
  let deep = -Infinity, rx = 0, ry = 0;
  for (const q of b.pts) {
    const wx = c * q.x - s * q.y;
    const wy = s * q.x + c * q.y;
    if (wy > deep) {
      deep = wy;
      rx = wx;
      ry = wy;
    }
  }
  const pen = b.y + deep + b.rad - ground;
  if (pen > 0) {
    b.touching = true;
    b.y -= pen;
    const vcy = b.vy + b.w * rx;
    if (vcy > 0) {
      // normal points up; r × n = -rx
      const rn = -rx;
      const j = ((1 + BOUNCE) * vcy) / (1 + (rn * rn) / b.I);
      b.vy -= j;
      b.w += (rn * j) / b.I;
      const vcx = b.vx - b.w * ry;
      const rt = -ry;
      const jt = Math.max(-FRICTION * j, Math.min(FRICTION * j, -vcx / (1 + (rt * rt) / b.I)));
      b.vx += jt;
      b.w += (rt * jt) / b.I;
      thump(b, vcy, 0, rx, ry + b.rad);
    }
  }

  // Side walls.
  const e = extent(b);
  if (b.x + e.minX < 0) {
    b.x = -e.minX;
    if (b.vx < 0) {
      thump(b, -b.vx, 1, e.minX, 0);
      b.vx = -b.vx * BOUNCE;
      b.w *= 0.7;
    }
  } else if (b.x + e.maxX > W) {
    b.x = W - e.maxX;
    if (b.vx > 0) {
      thump(b, b.vx, 1, e.maxX, 0);
      b.vx = -b.vx * BOUNCE;
      b.w *= 0.7;
    }
  }
}

/**
 * Pieces knock into each other, so they heap instead of passing through.
 * Each pair resolves at its deepest touching points, with spin and friction.
 */
function collide(list: Body[], held: number) {
  const active: number[] = [];
  const pts: { x: number; y: number }[][] = [];
  const box: { x0: number; y0: number; x1: number; y1: number }[] = [];
  list.forEach((b, i) => {
    if (b.mode !== "free") return;
    const w = worldPts(b);
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const q of w) {
      x0 = Math.min(x0, q.x);
      y0 = Math.min(y0, q.y);
      x1 = Math.max(x1, q.x);
      y1 = Math.max(y1, q.y);
    }
    pts[i] = w;
    box[i] = { x0: x0 - b.rad - 1, y0: y0 - b.rad - 1, x1: x1 + b.rad + 1, y1: y1 + b.rad + 1 };
    active.push(i);
  });
  for (let m = 0; m < active.length; m++) {
    for (let n = m + 1; n < active.length; n++) {
      const i = active[m];
      const j = active[n];
      const A = list[i];
      const B = list[j];
      const ba = box[i];
      const bb = box[j];
      if (ba.x1 < bb.x0 || bb.x1 < ba.x0 || ba.y1 < bb.y0 || bb.y1 < ba.y0) continue;
      const invA = i === held || A.asleep ? 0 : 1;
      const invB = j === held || B.asleep ? 0 : 1;
      if (!invA && !invB) continue;
      const reach = A.rad + B.rad + 1.2;
      let best = Infinity, pa = pts[i][0], pb = pts[j][0];
      for (const qa of pts[i]) {
        for (const qb of pts[j]) {
          const d2 = (qb.x - qa.x) ** 2 + (qb.y - qa.y) ** 2;
          if (d2 < best) {
            best = d2;
            pa = qa;
            pb = qb;
          }
        }
      }
      const d = Math.sqrt(best);
      if (d >= reach) continue;
      const nx = d > 1e-4 ? (pb.x - pa.x) / d : 0;
      const ny = d > 1e-4 ? (pb.y - pa.y) / d : 1;
      const pen = Math.max(0, reach - d - 0.6);
      const share = invA + invB;
      A.x -= nx * pen * (invA / share) * 0.35;
      A.y -= ny * pen * (invA / share) * 0.35;
      B.x += nx * pen * (invB / share) * 0.35;
      B.y += ny * pen * (invB / share) * 0.35;
      A.touching = B.touching = true;

      const rax = pa.x - A.x, ray = pa.y - A.y;
      const rbx = pb.x - B.x, rby = pb.y - B.y;
      const vax = A.vx - A.w * ray, vay = A.vy + A.w * rax;
      const vbx = B.vx - B.w * rby, vby = B.vy + B.w * rbx;
      const rvx = vbx - vax, rvy = vby - vay;
      const vn = rvx * nx + rvy * ny;
      if (vn >= 0) continue;
      // A real knock wakes a sleeping piece; it moves from the next step.
      if (vn < -160) {
        if (A.asleep) wake(A);
        if (B.asleep) wake(B);
      }
      const raN = rax * ny - ray * nx;
      const rbN = rbx * ny - rby * nx;
      const kn = invA + invB + (raN * raN * invA) / A.I + (rbN * rbN * invB) / B.I;
      const jn = (-(1 + 0.1) * vn) / kn;
      A.vx -= jn * nx * invA;
      A.vy -= jn * ny * invA;
      A.w -= (raN * jn * invA) / A.I;
      B.vx += jn * nx * invB;
      B.vy += jn * ny * invB;
      B.w += (rbN * jn * invB) / B.I;
      // friction along the contact
      const tx = -ny, ty = nx;
      const vt = rvx * tx + rvy * ty;
      const raT = rax * ty - ray * tx;
      const rbT = rbx * ty - rby * tx;
      const kt = invA + invB + (raT * raT * invA) / A.I + (rbT * rbT * invB) / B.I;
      const jt = Math.max(-FRICTION * jn, Math.min(FRICTION * jn, -vt / kt));
      A.vx -= jt * tx * invA;
      A.vy -= jt * ty * invA;
      A.w -= (raT * jt * invA) / A.I;
      B.vx += jt * tx * invB;
      B.vy += jt * ty * invB;
      B.w += (rbT * jt * invB) / B.I;
    }
  }
}

function wake(b: Body) {
  b.asleep = false;
  b.rest = 0;
  b.landed = -1;
}

/** Wake only the pieces close enough to have been resting on this one. */
function wakeAround(list: Body[], b: Body) {
  const reach = Math.max(...b.pts.map((q) => Math.hypot(q.x, q.y))) + 24;
  for (const o of list) {
    if (o === b || !o.asleep) continue;
    if (Math.hypot(o.x - b.x, o.y - b.y) < reach + Math.max(...o.pts.map((q) => Math.hypot(q.x, q.y)))) wake(o);
  }
  wake(b);
}

/** The squash spring settles on its own time, whatever the body is doing. */
function stepSquash(b: Body, dt: number) {
  if (b.pressed) return;
  b.sqv += (-SQUASH_K * b.sq - SQUASH_C * b.sqv) * dt;
  b.sq = Math.max(-0.35, Math.min(0.55, b.sq + b.sqv * dt));
}

/** A piece the visitor holds follows the pointer and mushes against whatever it's pushed into. */
function stepHeld(b: Body, d: Drag, ground: number, W: number) {
  b.x = d.px - d.ox;
  b.y = d.py - d.oy;
  b.vx = d.vx;
  b.vy = d.vy;
  b.w *= 0.9;
  const e = extent(b);
  const size = Math.max(24, e.maxX - e.minX);
  let push = 0;
  let axis: 0 | 1 = 0;
  let ax = 0;
  let ay = 0;
  if (b.y + e.maxY > ground) {
    push = b.y + e.maxY - ground;
    b.y -= push;
    ax = e.lowX;
    ay = e.maxY;
  }
  if (b.x + e.minX < 0 && -(b.x + e.minX) > push) {
    push = -(b.x + e.minX);
    b.x += push;
    axis = 1;
    ax = e.minX;
    ay = 0;
  } else if (b.x + e.maxX > W && b.x + e.maxX - W > push) {
    push = b.x + e.maxX - W;
    b.x -= push;
    axis = 1;
    ax = e.maxX;
    ay = 0;
  }
  b.pressed = push > 0;
  if (b.pressed) {
    b.axis = axis;
    b.ax = ax;
    b.ay = ay;
    b.sq = Math.min(0.55, push / (size * 0.8));
    b.sqv = 0;
  }
}

function simulate(
  bodies: Body[],
  t: number,
  dt: number,
  floor: number,
  W: number,
  H: number,
  drag: Drag | null,
  hand: { x: number; y: number } | null,
) {
  bodies.forEach((b, i) => {
    b.touching = false;
    if (b.mode === "wall") {
      if (t < b.delay) return;
      b.mode = "free";
      b.vx = b.kick.vx;
      b.vy = b.kick.vy;
      b.w = b.kick.w;
    }
    if (b.mode === "free") {
      if (drag && drag.i === i) stepHeld(b, drag, floor, W);
      else {
        b.pressed = false;
        if (!b.asleep) stepBody(b, dt, floor, W);
      }
      if (b.y > H + 300 || b.y < -H * 2) b.mode = "gone";
    } else if (b.mode === "carried" && hand) {
      // Held up in the figure's hand, swinging a little behind it.
      const f = Math.min(1, dt * 22);
      b.vx = b.vy = b.w = 0;
      b.x += (hand.x - b.x) * f;
      b.y += (hand.y - b.y) * f;
      b.a += (Math.round(b.a / (Math.PI * 2)) * Math.PI * 2 + 0.3 - b.a) * f * 0.3;
    } else if (b.mode === "fly" && b.fly) {
      // Thrown back up the wall on an arc, landing exactly where it broke off.
      const u = Math.min(1, (t - b.fly.t0) / b.fly.dur);
      const e = 1 - Math.pow(1 - u, 2);
      b.x = b.fly.x0 + (b.p0x - b.fly.x0) * e;
      b.y = b.fly.y0 + (b.p0y - b.fly.y0) * e - Math.sin(Math.PI * u) * b.fly.arc;
      b.a = b.fly.a0 + (b.fly.a1 - b.fly.a0) * e;
      if (u >= 1) {
        b.mode = "home";
        b.x = b.p0x;
        b.y = b.p0y;
        b.a = b.fly.a1;
        b.vx = b.vy = b.w = 0;
        b.axis = 0;
        b.ax = b.ay = 0;
      }
    }
    stepSquash(b, dt);
  });
  collide(bodies, drag ? drag.i : -1);
  // Anything resting against the floor or another piece bleeds energy, settles, and sleeps.
  for (const b of bodies) {
    if (b.mode !== "free" || b.asleep || (drag && bodies[drag.i] === b)) continue;
    if (b.touching) {
      b.vx *= 0.94;
      b.w *= 0.85;
      if (b.landed < 0 && Math.abs(b.vy) < 300) b.landed = t;
    }
    const slow = b.touching && Math.hypot(b.vx, b.vy) < 45 && Math.abs(b.w) < 1.2;
    b.rest = slow ? b.rest + dt : 0;
    // Asleep once it's still, and no matter what once it has sat on something for a moment:
    // a piece on the pile never rocks back and forth.
    if (b.rest > 0.12 || (b.landed >= 0 && t - b.landed > 0.7)) {
      b.asleep = true;
      b.vx = b.vy = b.w = 0;
    }
  }
}

/** SVG transform for a body: squash about its contact, then its own spin and position. */
function bodyTransform(b: Body, sig: SigFrame) {
  const x = b.x;
  const y = b.y;
  const flat = 1 - b.sq;
  const wide = 1 + b.sq * 0.7;
  const [sx, sy] = b.axis === 0 ? [wide, flat] : [flat, wide];
  const r = (v: number) => Math.round(v * 100) / 100;
  return (
    `translate(${r(x + b.ax)} ${r(y + b.ay)}) scale(${r(sx)} ${r(sy)}) translate(${r(-b.ax)} ${r(-b.ay)}) ` +
    `rotate(${r((b.a * 180) / Math.PI)}) translate(${r(-b.p0x)} ${r(-b.p0y)}) translate(${r(sig.ox)} ${r(sig.oy)}) scale(${sig.k})`
  );
}

/* ── The figure ──────────────────────────────────────────────────── */
// The figure's poses: each one is a way of moving the whole cut-out.
type Pose = Clip;
type Face = "left" | "right" | "front";
const RIG_W = 80;
const RIG_H = 160;

/* ── The video figure ───────────────────────────────────────────────────── */
// Failenn, from a video of her: each pose is a short clip cut out frame by
// frame and played as stop-motion at 12 frames a second. Every frame is on the
// same scale with her feet on the same floor line. Strips live in /intro/me/clips.
const CLIP_DIR = "/intro/me/clips";
/**
 * Bump whenever the strips are re-exported. Each file keeps its name, so without
 * this a browser can keep an old strip with a different frame count and slice it
 * wrong (two of her, or half of her, on screen at once).
 */
export const CLIP_REV = "23";
const clipUrl = (clip: string) => `${CLIP_DIR}/${CLIPS[clip as Clip]?.src ?? clip}.webp?v=${CLIP_REV}-${CLIPS[clip as Clip]?.frames ?? 0}`;
const CLIP_FPS = 12;
/** Each frame's box in rig px: wider and taller than the 80 × 160 body box, for arms and steps. */
const CLIP_W = 120;
const CLIP_H = 220;
type Clip = "idle" | "talk" | "reach1" | "reach2" | "reach3" | "hello" | "waveLoop" | "pull" | "walkback" | "turn" | "thumbs" | "present" | "bye";
/** `bounce` plays forward then backward, so a loop never jumps back to its start. */
/** `hold` shows just that one frame, breathing, instead of playing the clip. */
/** `w` widens the frame box (rig px) and `anchor` says where across it her feet or head sit. */
/** Whole numbers from a to b, counting either way, both ends included. */
const range = (a: number, b: number) => Array.from({ length: Math.abs(b - a) + 1 }, (_, i) => (a <= b ? a + i : a - i));

const CLIPS: Record<
  Clip,
  { frames: number; loop: boolean; facing: "left" | "right" | "front"; fps?: number; bounce?: boolean; hold?: number; w?: number; anchor?: number; seq?: number[]; src?: Clip }
> = {
  // Standing: one still from 0:14 of the second take, arms down, both feet showing,
  // looking at you. A loop of real footage repeating reads uncanny, so she just breathes and sways.
  idle: { frames: 1, loop: false, facing: "front", hold: 0 },
  // The second take, 0:20–0:23: standing relaxed and swaying while she talks,
  // played forward then back so it never jumps.
  talk: { frames: 37, loop: true, facing: "front", bounce: true, w: 61, anchor: 0.506 },
  // The cleanup, from the first take (2:13.8–2:22.7): three cycles of squatting for a
  // piece, standing and reaching it up to the wall, played one after another.
  reach1: { frames: 30, loop: false, facing: "front", w: 81, anchor: 0.485 },
  reach2: { frames: 42, loop: false, facing: "front", w: 69, anchor: 0.431 },
  reach3: { frames: 35, loop: false, facing: "front", w: 64, anchor: 0.49 },
  // The second take, 2:02.2–2:04.7: hands at her sides, then up into a wave. She steps
  // back as it starts, so those frames are scaled back to her size where she stops.
  hello: { frames: 31, loop: false, facing: "front", w: 71, anchor: 0.45 },
  // The same wave, looped while you hover over her: just the waving, back and forth.
  waveLoop: { frames: 31, src: "hello", loop: true, facing: "front", w: 71, anchor: 0.45, seq: [...range(6, 30), ...range(29, 7)] },
  // The haul (see PULL_S): lean back on the chains, walk backward, turn to you.
  pull: { frames: 59, loop: false, facing: "right", fps: PULL_FPS, seq: PULL_SEQ, w: 117, anchor: 0.505 },
  // 1:32.3–1:32.9 of the second take at 15fps (an even two video frames each): one
  // step backward, held on her hips and joined where her whole outline matches best.
  walkback: { frames: 9, loop: true, fps: WALK_FPS, facing: "right", w: 86, anchor: 0.509 },
  turn: { frames: 12, loop: false, facing: "right", w: 96, anchor: 0.353 },
  // Two thumbs up to camera once the work is in, scaled to her height in the other clips
  // and set so her body picks up where the turn leaves it.
  thumbs: { frames: 10, loop: false, facing: "front", anchor: 0.448 },
  // 1:30.25–1:31.5, hand out, smiling
  present: { frames: 16, loop: false, facing: "right", w: 160 },
  // 1:49.75–1:51.75, leaning in close and waving
  bye: { frames: 25, loop: false, facing: "front", w: 160 },
};
/** Plays one clip from its first frame; a new clip remounts it. */
function ClipPlayer({
  clip,
  flip,
  reduce,
  still,
  drive,
}: {
  clip: Clip;
  flip: boolean;
  reduce: boolean;
  still?: boolean;
  /** When given, the frame comes from this (frames, counted from 0) instead of a timer. */
  drive?: MotionValue<number>;
}) {
  const { frames, loop, fps = CLIP_FPS, bounce, hold, w = CLIP_W, anchor = 0.5, seq } = CLIPS[clip];
  const none = useMotionValue(0);
  const driven = useTransform(drive ?? none, (v) => {
    const k = ((Math.floor(v) % frames) + frames) % frames;
    return `${frames > 1 ? (k / (frames - 1)) * 100 : 0}% 0`;
  });
  // `seq` plays the frames in its own order, once, instead of straight through
  const steps = seq?.length ?? frames;
  const [c, setC] = useState(reduce && !loop ? steps - 1 : 0);
  useEffect(() => {
    if (reduce || still || hold !== undefined || drive) return;
    const id = setInterval(() => setC((v) => (loop ? v + 1 : Math.min(steps - 1, v + 1))), 1000 / fps);
    return () => clearInterval(id);
  }, [steps, loop, fps, reduce, still, hold, drive]);
  const period = bounce ? Math.max(1, frames * 2 - 2) : frames;
  const k = loop ? c % (seq ? steps : period) : c;
  const f = hold ?? (seq ? seq[k] : bounce && k >= frames ? period - k : k);
  return (
    <motion.div
      className="absolute bottom-0 origin-bottom bg-no-repeat"
      animate={hold !== undefined && !reduce ? { scaleY: [1, 1.012, 1], rotate: [0, 0.8, 0, -0.8, 0] } : { scaleY: 1, rotate: 0 }}
      transition={
        hold !== undefined && !reduce
          ? { scaleY: { duration: 3.6, repeat: Infinity, ease: "easeInOut" }, rotate: { duration: 5.6, repeat: Infinity, ease: "easeInOut" } }
          : { duration: 0 }
      }
      style={{
        left: RIG_W / 2 - w * (flip ? 1 - anchor : anchor),
        width: w,
        height: CLIP_H,
        backgroundImage: `url(${clipUrl(clip)})`,
        backgroundSize: `${frames * 100}% 100%`,
        backgroundPosition: drive && !reduce ? driven : `${frames > 1 ? (f / (frames - 1)) * 100 : 0}% 0`,
        scaleX: flip ? -1 : 1,
      }}
    />
  );
}

/** `still` holds her on the first frame of the pose: she only moves when something asks her to. */
export function ClipFigure({
  pose,
  poseKey,
  face,
  reduce,
  still,
  drive,
}: {
  pose: Pose;
  poseKey: number;
  face: Face;
  reduce: boolean;
  still?: boolean;
  drive?: MotionValue<number>;
}) {
  const clip = pose;
  // Each clip was filmed facing one way; mirror it when she needs to face the other.
  const facing = CLIPS[clip].facing;
  const flip = facing === "left" ? face === "right" : face === "left";
  const once = !CLIPS[clip].loop;
  return (
    <div className="relative" style={{ width: RIG_W, height: RIG_H }}>
      <div className="absolute bottom-[-3px] left-[10px] h-[6px] w-[60px] rounded-full bg-[#1c1b1a]/12 blur-[2px]" />
      {/* One clip hands off to the next without a cut: the new one is there at once,
          and the one before fades off over it. */}
      <AnimatePresence initial={false}>
        <motion.div
          key={once ? `${clip}-${poseKey}` : `${clip}-${still ? "still" : "on"}`}
          className="absolute inset-0"
          style={{ zIndex: 0 }}
          exit={reduce ? undefined : { opacity: 0, zIndex: 1, transition: { duration: 0.16, ease: "easeOut" } }}
        >
          <ClipPlayer clip={clip} flip={flip} reduce={reduce} still={still} drive={drive} />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/**
 * Load and decode every strip up front, off the main thread, so a pose change never
 * flashes empty and no big strip decodes mid-scene (that hitched the fall and the walk).
 * The decoded images are held so the browser keeps them ready.
 */
function ClipPreload() {
  const held = useRef<HTMLImageElement[]>([]);
  useEffect(() => {
    held.current = (Object.keys(CLIPS) as Clip[]).map((c) => {
      const img = new Image();
      img.decoding = "async";
      img.src = clipUrl(c);
      img.decode().catch(() => {});
      return img;
    });
  }, []);
  return null;
}

/* ── The door ───────────────────────────────────────────────────────────── */
/** A hand-wobbled line through points, so it reads sprayed by hand rather than ruled. */
function wobble(pts: [number, number][], seed: number, amt = 1.6) {
  const r = rng(seed);
  const out: string[] = [];
  pts.forEach(([x, y], i) => {
    // a few in-between points along each edge, each nudged a little off the line
    if (i > 0) {
      const [px, py] = pts[i - 1];
      for (let k = 1; k < 4; k++) {
        const t = k / 4;
        out.push(`${(px + (x - px) * t + (r() - 0.5) * amt).toFixed(1)} ${(py + (y - py) * t + (r() - 0.5) * amt).toFixed(1)}`);
      }
    }
    out.push(`${(x + (r() - 0.5) * amt).toFixed(1)} ${(y + (r() - 0.5) * amt).toFixed(1)}`);
  });
  return "M" + out.join(" L");
}
const DOOR_FRAME = wobble(
  [
    [0, DOOR_H],
    [0, 0],
    [DOOR_W, 0],
    [DOOR_W, DOOR_H],
  ],
  7,
);

/**
 * The door she comes through, sprayed onto the wall by the same can as the
 * signature: the can traces the frame, the leaf and knob follow, and it swings
 * open on its hinge when it's time.
 */
function SprayDoor({ x, ground, s, open, canW }: { x: number; ground: number; s: number; open: boolean; canW: number }) {
  const frameRef = useRef<SVGPathElement>(null);
  const progress = useMotionValue(0);
  // The frame's length, measured once it's drawn. A motion value, so the dash and
  // the can read the real length rather than the zero they started with.
  const len = useMotionValue(0);
  useLayoutEffect(() => {
    if (frameRef.current) len.set(frameRef.current.getTotalLength());
  }, [len]);
  /** 0 → 1 as the can moves from the end of the frame over to spray the knob. */
  const toKnob = useMotionValue(0);
  /** spraying: the can is out; dot: the knob is sprayed on; done: the can has gone. */
  const [phase, setPhase] = useState<"wait" | "spraying" | "dot" | "done">("wait");
  useEffect(() => {
    // the can comes out exactly when the spraying starts, not during the wait before it
    const out = setTimeout(() => setPhase("spraying"), DOOR_SPRAY_AT * 1000);
    let knob: ReturnType<typeof animate> | undefined;
    let away: ReturnType<typeof setTimeout> | undefined;
    const c = animate(progress, 1, {
      duration: DOOR_SPRAY_S,
      delay: DOOR_SPRAY_AT,
      ease: [0.3, 0.05, 0.6, 1],
      onComplete: () => {
        // then over to the knob, one quick burst, and away
        knob = animate(toKnob, 1, {
          duration: 0.35,
          ease: EASE,
          onComplete: () => {
            setPhase("dot");
            away = setTimeout(() => setPhase("done"), 280);
          },
        });
      },
    });
    return () => {
      clearTimeout(out);
      clearTimeout(away);
      c.stop();
      knob?.stop();
    };
  }, [progress, toKnob]);
  const dashArray = useTransform(len, (l) => `${l || 2000} ${l || 2000}`);
  const dash = useTransform([progress, len], ([p, l]: number[]) => (l || 2000) * (1 - p));
  const tip = (p: number, l: number) => frameRef.current?.getPointAtLength(p * l) ?? { x: 0, y: DOOR_H };
  const knobX = DOOR_W - 16;
  const knobY = DOOR_H * 0.54;
  const canX = useTransform([progress, len, toKnob], ([p, l, k]: number[]) => {
    const a = tip(p, l).x;
    return k > 0 ? a + (knobX - a) * k : a;
  });
  const canY = useTransform([progress, len, toKnob], ([p, l, k]: number[]) => {
    const a = tip(p, l).y;
    return k > 0 ? a + (knobY - a) * k : a;
  });
  const pad = 70;
  const ink = 5.5;
  const canH = (canW / CAN_ASPECT) / s;
  const cw = canW / s;
  const place = {
    left: x - (DOOR_W / 2) * s - pad * s,
    top: ground - DOOR_H * s - pad * s,
    width: (DOOR_W + pad * 2) * s,
    height: (DOOR_H + pad) * s,
  };
  const view = `${-pad} ${-pad} ${DOOR_W + pad * 2} ${DOOR_H + pad}`;
  return (
    <>
    {/* the door is on the wall, behind the rubble */}
    <svg aria-hidden className="pointer-events-none absolute z-[1] overflow-visible" style={place} viewBox={view}>
      {/* open, the doorway goes dark: one shape, filled from the open side across */}
      <motion.path
        d={DOOR_FRAME + " Z"}
        fill={INK_DARK}
        style={{ transformBox: "fill-box", originX: 1 }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: open ? 1 : 0 }}
        transition={{ duration: open ? DOOR_OPEN_S : 0.4, ease: EASE, delay: open ? 0 : 0.4 }}
      />
      {/* the knob: the can sprays it on last, a dot that swells in; gone while it's open */}
      <motion.circle
        cx={knobX}
        cy={knobY}
        fill={INK_DARK}
        initial={{ r: 0 }}
        animate={{ r: (phase === "dot" || phase === "done") && !open ? 4.5 : 0 }}
        transition={{ duration: open ? 0.15 : 0.22, ease: EASE }}
      />
      {/* the frame, sprayed on stroke by stroke */}
      <path ref={frameRef} d={DOOR_FRAME} fill="none" stroke="none" />
      <motion.path
        d={DOOR_FRAME}
        fill="none"
        stroke={INK_DARK}
        strokeWidth={ink}
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ strokeDasharray: dashArray, strokeDashoffset: dash }}
      />
    </svg>
    {/* the can is in front of the wall, so it passes over the rubble */}
    <svg aria-hidden className="pointer-events-none absolute z-[3] overflow-visible" style={place} viewBox={view}>
      {/* the can, nozzle on the wet end of the line */}
      <motion.g style={{ x: canX, y: canY }} initial={{ opacity: 0 }} animate={{ opacity: phase === "spraying" || phase === "dot" ? 1 : 0 }} transition={{ duration: 0.15 }}>
        <g transform="rotate(-24)">
          <image href={CAN_SRC} x={-CAN_NOZZLE.x * cw} y={-CAN_NOZZLE.y * canH} width={cw} height={canH} />
        </g>
      </motion.g>
    </svg>
    </>
  );
}

/* ── The cleanup script ─────────────────────────────────────────────────── */
// The figure walks to a piece, squats, picks it up, carries it under the spot
// it fell from and shoves it back onto the wall. Three times. Then one of
// them falls straight back off.
type Seg = { t0: number; dur: number; x0: number; x1: number; pose: Pose; face: Face; hand: "none" | "hold" };
type Ev = { at: number; kind: "pick" | "throw" | "drop" | "done"; i: number; fired?: boolean };

/** The three reach cycles: where in each she has the piece in her hands, and where she lets it go, in frames. */
const REACH: { pose: Pose; frames: number; pick: number; lift: number }[] = [
  { pose: "reach1", frames: 30, pick: 8, lift: 20 },
  { pose: "reach2", frames: 42, pick: 14, lift: 32 },
  { pose: "reach3", frames: 35, pick: 10, lift: 22 },
];

/** `t0` is when the first cycle started playing: the door was still opening. */
function planCleanup(list: Body[], t0: number, startX: number, W: number, s: number) {
  const segs: Seg[] = [];
  const evs: Ev[] = [];
  let t = t0;
  const x = Math.max(40, Math.min(W - 40, startX));
  const taken: number[] = [];

  // She stays where she came out of the door: each nearby piece comes to her hands
  // when she squats, and she reaches it straight back up to its spot from there.
  for (const r of REACH) {
    let best = -1;
    let bestScore = Infinity;
    list.forEach((b, i) => {
      if (b.mode !== "free" || taken.includes(i)) return;
      if (taken.some((j) => Math.abs(list[j].p0x - b.p0x) < 40 * s && Math.abs(list[j].p0y - b.p0y) < 40 * s)) return;
      const score = Math.abs(b.x - x) + Math.abs(b.p0x - x) * 0.4;
      if (score < bestScore) {
        bestScore = score;
        best = i;
      }
    });
    const pick = t + r.pick / 12;
    const lift = t + r.lift / 12;
    const end = t + r.frames / 12;
    segs.push({ t0: t, dur: pick - t, x0: x, x1: x, pose: r.pose, face: "front", hand: "none" });
    segs.push({ t0: pick, dur: lift - pick, x0: x, x1: x, pose: r.pose, face: "front", hand: best >= 0 ? "hold" : "none" });
    segs.push({ t0: lift, dur: end - lift, x0: x, x1: x, pose: r.pose, face: "front", hand: "none" });
    if (best >= 0) {
      taken.push(best);
      evs.push({ at: pick, kind: "pick", i: best });
      evs.push({ at: lift, kind: "throw", i: best });
    }
    t = end;
  }
  // Straight from the last reach into the wave, no standing beat between. The first
  // piece she put back gives up and falls off the wall behind her as she does.
  if (taken.length) evs.push({ at: t, kind: "drop", i: taken[0] });
  evs.push({ at: t, kind: "done", i: -1 });
  return { segs, evs, endX: x };
}

/* ── Speech ─────────────────────────────────────────────────────────────── */
function Typed({ text, instant }: { text: string; instant: boolean }) {
  const [n, setN] = useState(instant ? text.length : 0);
  useEffect(() => {
    if (instant) return;
    const id = setInterval(() => setN((v) => Math.min(text.length, v + 1)), 26);
    return () => clearInterval(id);
  }, [text, instant]);
  return <span aria-hidden>{text.slice(0, n)}</span>;
}

/* ── Spray: each stroke wets in turn as the can passes ──────────────────── */
function SprayStroke({
  d,
  w,
  len,
  from,
  progress,
  total,
  haze,
}: {
  d: string;
  w: number;
  len: number;
  from: number;
  progress: MotionValue<number>;
  total: number;
  haze: boolean;
}) {
  const off = useTransform(progress, (p) => len - Math.max(0, Math.min(len, p * total - from)));
  return (
    <motion.path
      d={d}
      fill="none"
      stroke={INK_DARK}
      strokeWidth={(haze ? HAZE_W : INK_W) * w}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ strokeDasharray: len, strokeDashoffset: off }}
    />
  );
}

/* ── Cards ──────────────────────────────────────────────────────────────── */
/** The one gap between cards, across and down alike, and at the open edges: enough that their scribbled outlines never touch. */
const CARD_GAP = 56;

/**
 * Big cards, two by two, as large as fits beside her (above her on phones),
 * with the same gap between them across and down, centered in the space.
 * Beside her they run all the way down the page, past the floor she stands on.
 */
/** Width of the lane left of the cards where she stands, px. */
const LANE = 220;

function cardGrid(W: number, H: number, ground: number, charH: number, s: number, row: boolean, rows = 2) {
  const gap = CARD_GAP;
  // a lane down the left for her, with room for what she says above her head
  const x0 = row ? LANE * s : 0;
  const x1 = W - (row ? gap : 0);
  const y0 = 40;
  const y1 = row ? H - gap : ground - charH - 10;
  // A little stagger so it reads as cards laid down by hand, not a spreadsheet:
  // the right column sits lower, and each card is nudged a touch off the line.
  const drop = row ? 28 : 10;
  const cw = Math.max(90, Math.min((x1 - x0 - gap * (row ? 1 : 3)) / 2, ((y1 - y0 - gap * (rows - 1) - drop) / rows) * (16 / 9)));
  const ch = (cw * 9) / 16;
  // centred on the page itself, as long as that keeps clear of her lane
  const left = Math.max(x0, (W - (cw * 2 + gap)) / 2);
  const top = y0 + (y1 - y0 - (ch * rows + gap * (rows - 1) + drop)) / 2;
  const nudge = [
    [0, 0],
    [6, drop],
    [-6, 0],
    [0, drop],
  ];
  const slots = [0, 1, 2, 3].map((k) => ({
    x: left + (k % 2) * (cw + gap) + (row ? nudge[k][0] : 0),
    y: top + Math.floor(k / 2) * (ch + gap) + nudge[k][1],
  }));
  return { cw, slots };
}

type DeckItem = { title: string; project?: FolderProject };

/**
 * A chain from (x1, y1) to (x2, y2): oval links face-on, every other one seen
 * edge-on as a short bar through the ovals either side, the way a chain is drawn.
 */
/** The chains go on one after another: how far along chain `k` of `n` the can is. */
const chainU = (t: number, k: number, n: number) => Math.max(0, Math.min(1, t * n - k));
/** Where the line from (x1, y1) to (x2, y2) leaves the stage, as a share of its length. */
const toEdge = (x1: number, x2: number, W: number) => (x2 > W ? Math.max(0, (W - 8 - x1) / (x2 - x1)) : 1);

/**
 * The fine spatter a can leaves either side of a sprayed line: a few dots per link,
 * thicker near the line and thinning out, seeded so they hold still as the chain moves.
 */
function chainSpecks(x1: number, y1: number, x2: number, y2: number, seed = 1, limit = Infinity) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 4) return "";
  const ux = dx / len;
  const uy = dy / len;
  const r = (v: number) => Math.round(v * 10) / 10;
  let d = "";
  for (let i = 0, t = 4; t < Math.min(len - 3, limit); i++, t += LINK_PITCH / 2) {
    const n = rng(seed * 409 + i * 17);
    for (let k = 0; k < 3; k++) {
      const along = t + (n() - 0.5) * LINK_PITCH;
      const side = (n() - 0.5) * 2;
      const off = Math.sign(side) * (4.5 + Math.pow(Math.abs(side), 2.2) * 9);
      const x = x1 + ux * along - uy * off;
      const y = y1 + uy * along + ux * off;
      d += `M${r(x)} ${r(y)}h0.01`;
    }
  }
  return d;
}

/** How far apart the chain's links sit, px. */
const LINK_PITCH = 6 * 1.45;

function chainPath(x1: number, y1: number, x2: number, y2: number, seed = 1, limit = Infinity) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 4) return "";
  const ux = dx / len;
  const uy = dy / len;
  const pitch = LINK_PITCH;
  const base = (Math.atan2(dy, dx) * 180) / Math.PI;
  const r = (v: number) => Math.round(v * 10) / 10;
  let d = "";
  // Each link is sprayed by hand: a little bigger or smaller, a little off the line, a
  // little twisted, and the loop doesn't quite close. Seeded per link so it holds still.
  for (let i = 0, t = 6; t < Math.min(len - 3, limit); i++, t += pitch) {
    const n = rng(seed * 997 + i * 31);
    const j = () => n() - 0.5;
    const a = 6 + j() * 1.6; // half a link's length
    const b = 3.4 + j() * 1.2; // half its width
    const deg = base + j() * 16;
    const ox = j() * 1.6;
    const oy = j() * 1.6;
    const cx = x1 + ux * t + ox;
    const cy = y1 + uy * t + oy;
    const rad = (deg * Math.PI) / 180;
    const vx = Math.cos(rad);
    const vy = Math.sin(rad);
    const sx = cx - vx * a;
    const sy = cy - vy * a;
    const ex = cx + vx * a;
    const ey = cy + vy * a;
    const gap = 0.12 + n() * 0.25; // how far short of closing the second half stops
    const mx = cx - vx * a * Math.cos(gap) + vy * b * Math.sin(gap);
    const my = cy - vy * a * Math.cos(gap) - vx * b * Math.sin(gap);
    d +=
      i % 2 === 0
        ? `M${r(sx)} ${r(sy)}A${r(a)} ${r(b)} ${r(deg)} 1 1 ${r(ex)} ${r(ey)}A${r(a)} ${r(b)} ${r(deg)} 0 1 ${r(mx)} ${r(my)}`
        : `M${r(cx - vx * a * 0.95)} ${r(cy - vy * a * 0.95)}L${r(cx + vx * a * (0.8 + n() * 0.3))} ${r(cy + vy * a * (0.8 + n() * 0.3))}`;
  }
  return d;
}

/**
 * One card on a chain from her hands. The can sprays the chain on first, from her
 * hands out past the right edge where the card waits. As she hauls, the card glides
 * in on the same progress she walks back on, so the chain stays taut. Once it lands
 * the chain goes.
 */
function HauledCard({
  item,
  slot,
  cw,
  stage: W,
  wait,
  pull,
  spray,
  handX,
  handY,
  phase,
  reduce,
  index,
  count,
}: {
  item: DeckItem;
  slot: { x: number; y: number };
  cw: number;
  stage: number;
  /** How far right of its slot the card waits, past the edge, before the pull. */
  wait: number;
  pull: MotionValue<number>;
  /** 0 → 1 as the can sprays the chain out from her hands. */
  spray: MotionValue<number>;
  handX: MotionValue<number>;
  handY: MotionValue<number>;
  phase: "spray" | "pull" | "landed";
  reduce: boolean;
  /** This chain's turn in the spraying, of `count`. */
  index: number;
  count: number;
}) {
  // each chain gets its own hand-sprayed wobble
  const seed = Math.round(slot.x * 3 + slot.y);
  const ch = (cw * 9) / 16;
  const landed = phase === "landed";
  const x = useTransform(pull, (t) => (landed ? 0 : wait * (1 - t)));
  const cardX = useTransform(x, (v) => slot.x + v);
  const cy = slot.y + ch / 2;
  // The can sprays this chain on link by link, from her hands to the edge of the page,
  // in its turn after the one before. Nothing shows before its turn.
  const chain = useTransform([handX, handY, cardX, spray], ([a, b, c, t]: number[]) => {
    const u = chainU(t, index, count);
    if (u <= 0) return "";
    const len = Math.hypot(c - a, cy - b);
    return chainPath(a, b, c, cy, seed, u >= 1 ? Infinity : len * toEdge(a, c, W) * u);
  });
  const specks = useTransform([handX, handY, cardX, spray], ([a, b, c, t]: number[]) => {
    const u = chainU(t, index, count);
    if (u <= 0) return "";
    const len = Math.hypot(c - a, cy - b);
    return chainSpecks(a, b, c, cy, seed, u >= 1 ? Infinity : len * toEdge(a, c, W) * u);
  });
  return (
    <>
      <svg aria-hidden className="pointer-events-none absolute inset-0 z-[15] h-full w-full overflow-visible">
        <motion.g
          fill="none"
          stroke="#1c1b1a"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ opacity: !landed && !reduce ? 1 : 0 }}
          animate={{ opacity: !landed && !reduce ? 1 : 0 }}
          transition={{ duration: landed ? 0.5 : 0 }}
        >
          {/* sprayed: a wide haze and a tighter band of overspray, fine spatter either
              side, and the line itself, a little heavier where the paint pooled */}
          <motion.path d={chain} strokeWidth={11} strokeOpacity={0.035} />
          <motion.path d={chain} strokeWidth={5} strokeOpacity={0.08} />
          <motion.path d={specks} strokeWidth={1.3} strokeOpacity={0.5} />
          <motion.path d={chain} strokeWidth={1.9} strokeOpacity={0.9} />
        </motion.g>
      </svg>
      <div className="absolute z-20" style={{ left: slot.x, top: slot.y, width: cw }}>
        <motion.div style={{ x }} className="relative">
          <ProjectCard project={item.project} title={item.title} radius={CARD_R} />
          <SketchFrame w={cw} h={ch} r={CARD_R} seed={seed} at={index * 0.15} on={landed} reduce={reduce} />
          {/* the name sits under the work, so hovering only plays the video */}
          <p className="mt-3 text-center text-[15px] lowercase text-[#1c1b1a]">{item.title}</p>
        </motion.div>
      </div>
    </>
  );
}

/** The intro cards' corner radius, px. */
const CARD_R = 38;

/** The can on the wet end of the chains while it sprays them on, gone once they're done. */
function ChainCan({
  handX,
  handY,
  spray,
  ends,
  stage: W,
  canW,
}: {
  handX: MotionValue<number>;
  handY: MotionValue<number>;
  spray: MotionValue<number>;
  /** Where each chain is headed: the waiting card it's sprayed out to, in turn. */
  ends: { x: number; y: number }[];
  stage: number;
  canW: number;
}) {
  // On the wet end of whichever chain it's spraying, out to where that chain leaves the page.
  const at = (a: number, b: number, t: number) => {
    const n = ends.length;
    const k = Math.min(n - 1, Math.floor(t * n));
    const e = ends[k];
    const u = chainU(t, k, n) * toEdge(a, e.x, W);
    return { x: a + (e.x - a) * u, y: b + (e.y - b) * u };
  };
  const x = useTransform([handX, handY, spray], ([a, b, t]: number[]) => at(a, b, t).x);
  const y = useTransform([handX, handY, spray], ([a, b, t]: number[]) => at(a, b, t).y);
  const opacity = useTransform(spray, (t) => (t > 0 && t < 0.995 ? 1 : 0));
  return (
    <svg aria-hidden className="pointer-events-none absolute inset-0 z-[25] h-full w-full overflow-visible">
      <defs>
        <radialGradient id="chain-mist">
          <stop offset="0" stopColor="#1c1b1a" stopOpacity="0.28" />
          <stop offset="0.5" stopColor="#1c1b1a" stopOpacity="0.1" />
          <stop offset="1" stopColor="#1c1b1a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <motion.g style={{ x, y, opacity }}>
        {/* the mist where the paint hits */}
        <motion.circle
          r={13}
          fill="url(#chain-mist)"
          animate={{ scale: [0.85, 1.15, 0.9, 1.1, 0.85] }}
          transition={{ duration: 0.35, repeat: Infinity, ease: "linear" }}
        />
        <g transform="rotate(-24)">
          <image href={CAN_SRC} x={-CAN_NOZZLE.x * canW} y={-CAN_NOZZLE.y * CAN_H} width={canW} height={CAN_H} />
        </g>
      </motion.g>
    </svg>
  );
}

/* ── Stage geometry ─────────────────────────────────────────────────────── */
function stage(W: number, H: number) {
  const narrow = W < 700;
  const s = narrow ? 0.75 : 1;
  const ground = Math.min(H * 0.86, H - 56);
  const charH = RIG_H * s;
  // The signature is tall: fit it by height, leave room above the ground.
  const sigH = Math.min(ground - H * 0.08 - charH * 0.9, ((W * 0.9) / BOX.w) * BOX.h);
  const k = sigH / BOX.h;
  const sigW = BOX.w * k;
  const left = (W - sigW) / 2;
  // centered on the page, top to bottom
  const top = (H - sigH) / 2;
  const row = W >= 520;
  const present = { x: row ? 44 * s + 8 : W * 0.18, feet: ground };
  return { narrow, row, s, sig: { ox: left - BOX.x * k, oy: top - BOX.y * k, k } as SigFrame, charH, ground, present };
}

/* ── The scene ──────────────────────────────────────────────────────────── */
type Cards = { product: FolderProject[] };

/** Set once the intro has played (or been skipped) in this visit: coming back, you go straight to the end. */
const SEEN_KEY = "intro-seen";
const seenThisVisit = () => {
  try {
    return sessionStorage.getItem(SEEN_KEY) === "1";
  } catch {
    return false;
  }
};

function Scene({
  onReplay,
  onDone,
  resume = false,
}: {
  cards: Cards;
  onReplay: () => void;
  onDone?: (done: boolean) => void;
  /** Start on the finished scene when this visit has already seen the intro. */
  resume?: boolean;
}) {
  const reduce = useReducedMotion() ?? false;
  const boxRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const fullRef = useRef<SVGPathElement>(null);
  const strokeRefs = useRef<(SVGPathElement | null)[]>([]);
  const inkRefs = useRef<(SVGGElement | null)[]>([]);
  const hazeRefs = useRef<(SVGGElement | null)[]>([]);
  /** Whether the signature has broken yet. */
  const broke = useRef(reduce);
  const [box, setBox] = useState<{ w: number; h: number } | null>(null);
  const [lens, setLens] = useState<number[]>([]);
  const [pieces, setPieces] = useState<Piece[]>([]);
  const [step, setStep] = useState(reduce ? FINAL : 0);
  const [seg, setSeg] = useState<Seg | null>(null);
  const [canArt, setCanArt] = useState(true);
  /** The piece the visitor is holding, so its spot on the wall can show. */
  const [held, setHeld] = useState<number | null>(null);
  /**
   * Once you pick up a piece of the fallen signature, the intro waits for you to finish
   * putting it back together: until it's whole, you leave it alone for a while, or you
   * say you're done.
   */
  const [puzzling, setPuzzling] = useState(false);
  const lastTouch = useRef(0);
  const step1At = useRef(0);
  /** Where the cleanup left the figure standing. */
  const [endX, setEndX] = useState<number | null>(null);
  /** Once the intro is over she stands still, and waves while you hover over her. */
  const [hovered, setHovered] = useState(false);
  /** Partway through the wave she moves on to showing her work. */
  const [waved, setWaved] = useState(false);
  /** Which part of the haul she's in during step 5. */
  const [haul, setHaul] = useState<"walk" | "lean" | "turn" | "thumbs" | "say">("walk");
  /** 0 → 1 across the haul: how far in the cards have come. */
  const pull = useMotionValue(reduce ? 1 : 0);
  /** 0 → 1 as the can sprays the chains out from her hands, after the wave. */
  const spray = useMotionValue(reduce ? 1 : 0);
  /** Where her feet are across the page. She, the chains and her speech all follow it. */
  const figX = useMotionValue(0);
  /** Her fists, from her feet in rig px, and the stage scale and floor they're measured against. */
  const handDx = useMotionValue(HANDS_DOWN[0]);
  const handUp = useMotionValue(HANDS_DOWN[1]);
  const scaleMv = useMotionValue(1);
  const floorMv = useMotionValue(0);
  const handX = useTransform([figX, handDx, scaleMv], ([x, h, k]: number[]) => x + h * k);
  const handY = useTransform([floorMv, handUp, scaleMv], ([f, h, k]: number[]) => f - h * k);
  const figLeft = useTransform([figX, scaleMv], ([x, k]: number[]) => x - (RIG_W / 2) * k);
  // The walk's frame follows how far she has gone, not a clock, so her planted foot stays put.
  const walkFrom = useRef(0);
  const walkFrame = useTransform([figX, scaleMv], ([x, k]: number[]) => (walkFrom.current - x) / ((WALKBACK_PX * k) / WALK_FPS));
  /** How long she walks backward for, which depends on how far her spot is. */
  const walkS = useRef(2);
  const progress = useMotionValue(reduce ? 1 : 0);

  useLayoutEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const read = () => setBox({ w: el.clientWidth, h: el.clientHeight });
    read();
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Lengths are in scan units, so they only need measuring once.
  useLayoutEffect(() => {
    if (!box || lens.length) return;
    const strokes = strokeRefs.current.filter((p): p is SVGPathElement => !!p);
    if (strokes.length !== STROKES.length) return;
    setLens(strokes.map((p) => p.getTotalLength()));
    setPieces(cutPieces(strokes));
  }, [box, lens.length]);
  const total = lens.reduce((a, b) => a + b, 0);

  // The script runs itself: spray, then each beat holds for its time. The cleanup ends itself.
  useEffect(() => {
    if (step === 0) {
      if (!total) return;
      // Sign it at an even pace, then let it sit for a beat before it gives way.
      let pause: ReturnType<typeof setTimeout> | undefined;
      const c = animate(progress, 1, {
        duration: 3.8,
        ease: [0.25, 0.1, 0.75, 0.95],
        onComplete: () => {
          pause = setTimeout(() => setStep(1), 1300);
        },
      });
      return () => {
        c.stop();
        clearTimeout(pause);
      };
    }
    if (step !== 1) step1At.current = 0;
    if (step === 3 || step >= FINAL) return;
    if (step === 1 && !reduce) {
      // The usual beat, unless you've started putting it back: then it waits for you.
      const t0 = step1At.current || (step1At.current = performance.now());
      const id = setInterval(() => {
        const now = performance.now();
        if (now - t0 < HOLD_MS[1]) return;
        if (puzzling) {
          if (drag.current) return;
          const loose = bodies.current.some((b) => b.mode === "free" || b.mode === "fly");
          if (loose && now - lastTouch.current < PUZZLE_IDLE_MS) return;
        }
        clearInterval(id);
        setStep(2);
      }, 200);
      return () => clearInterval(id);
    }
    // Step 2: the door opens and she steps out to the pile.
    const ms =
      step === 2
        ? STEP2_S * 1000
        : step === 4 && !reduce
          ? // she keeps waving through "let me show you some of my work" while the chains are sprayed on
            (Math.max(CLIPS.hello.frames / CLIP_FPS, WAVE_SAY_S + CHAIN_AT + CHAIN_SPRAY_S) + 0.2) * 1000
          : step === 5
            ? (PULL_S + walkS.current + THUMBS_S + 2.8) * 1000
            : HOLD_MS[step];
    const t = setTimeout(() => setStep((v) => v + 1), ms);
    return () => clearTimeout(t);
  }, [step, total, progress, box, reduce, puzzling]);

  const g = box ? stage(box.w, box.h) : null;
  const sig = g?.sig;
  const W = box?.w ?? 0;
  const H = box?.h ?? 0;
  const ground = g?.ground ?? 0;
  const s = g?.s ?? 1;
  // The pile forms around the point the falling pieces lean toward. The door goes
  // just inside its left edge, behind the rubble, and she steps out to that edge.
  const pileX = sig ? sig.ox + (BOX.x + BOX.w * PILE_LEAN) * sig.k : W / 2;
  const doorX = pileX - 50 * s;
  const cleanX = doorX;

  // The can's nozzle sits exactly on the end of the wet line: the same path,
  // the same length, the same progress value that wets the strokes.
  const tip = (p: number) => fullRef.current?.getPointAtLength(p * total) ?? { x: 0, y: 0 };
  const canX = useTransform(progress, (p) => (sig ? sig.ox + tip(p).x * sig.k : 0));
  const canY = useTransform(progress, (p) => (sig ? sig.oy + tip(p).y * sig.k : 0));

  const bodies = useRef<Body[]>([]);
  const simT = useRef(0);
  const drag = useRef<Drag | null>(null);
  const stepRef = useRef(step);
  const script = useRef<ReturnType<typeof planCleanup> | null>(null);
  const segIdx = useRef(-1);
  const floorOn = useRef(true);
  useEffect(() => {
    stepRef.current = step;
  }, [step]);
  // After the wave, the can sprays the chains out from her hands to the waiting work.
  useEffect(() => {
    if (reduce) return;
    if (step < 4) spray.set(0);
    if (step > 4) spray.set(1);
    if (step !== 4 || !waved) return;
    // One quick pass per chain, one chain after another.
    const c = animate(spray, 1, { duration: CHAIN_SPRAY_S, delay: CHAIN_AT, ease: "linear" });
    return () => c.stop();
  }, [step, waved, reduce, spray]);
  // She walks back to her spot taking up the slack, then one big pull brings the whole
  // lot in: slow to get it moving, fast through the lean, settling as she hops upright.
  useEffect(() => {
    if (step !== 5 || reduce || haul === "turn" || haul === "thumbs" || haul === "say") return;
    const c =
      haul === "walk"
        ? animate(pull, WALK_PULL, { duration: walkS.current, ease: "linear" })
        : animate(pull, 1, { duration: PULL_S * (53 / 59), ease: [0.55, 0, 0.3, 1] });
    return () => c.stop();
  }, [step, haul, reduce, pull]);
  // Tell the page when the intro has played out, so it can let you scroll on.
  useEffect(() => {
    onDone?.(step >= FINAL);
  }, [step, onDone]);

  // Rebuild the bodies when the stage changes size, settled into the state the scene is in.
  const sigOx = sig?.ox ?? 0;
  const sigOy = sig?.oy ?? 0;
  const sigK = sig?.k ?? 1;
  useLayoutEffect(() => {
    if (!pieces.length || !W) return;
    const list = makeBodies(pieces, { ox: sigOx, oy: sigOy, k: sigK });
    bodies.current = list;
    drag.current = null;
    if (broke.current) {
      if (stepRef.current >= 5 || reduce) list.forEach((b) => (b.mode = "gone"));
      else for (let t = 0; t < 6; t += STEP) simulate(list, t, STEP, ground, W, H, null, null);
      simT.current = 6;
    }
  }, [pieces, sigOx, sigOy, sigK, ground, W, H, reduce]);

  // Step changes that reach into the physics.
  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    if (step === 1 && !broke.current) {
      broke.current = true;
      simT.current = 0;
    }
    if (step < 5 && !reduce) pull.set(0);
    if (step > 5) pull.set(1);
    if (step === 4 && !reduce) timers.push(setTimeout(() => setWaved(true), WAVE_SAY_S * 1000));
    if (step === 5 && !reduce) {
      setHaul("walk");
      timers.push(setTimeout(() => setHaul("lean"), walkS.current * 1000));
      // straight from the pull into the thumbs up, no turn between
      timers.push(setTimeout(() => setHaul("thumbs"), (walkS.current + PULL_S) * 1000));
      timers.push(setTimeout(() => setHaul("say"), (walkS.current + PULL_S + THUMBS_S) * 1000));
    }
    if (step === 5) {
      // The floor gives way and everything, put back or not, falls out of the picture.
      floorOn.current = false;
      bodies.current.forEach((b, i) => {
        wake(b);
        if (b.mode === "home" || b.mode === "wall" || b.mode === "carried" || b.mode === "fly") {
          b.mode = "free";
          b.vx = (Math.sin(i * 7.3) - 0.2) * 120;
          b.vy = -60 - (i % 5) * 20;
          b.w = Math.cos(i * 3.1) * 5;
        }
      });
    }
    return () => timers.forEach(clearTimeout);
  }, [step, reduce, pull]);

  // One loop runs the physics and the cleanup script from the break onward.
  const running = step >= 1 && !reduce;
  useLayoutEffect(() => {
    if (!running || !sig) return;
    let raf = 0;
    let last = -1;
    const handAt = (t: number) => {
      const sc = script.current;
      if (!sc) return null;
      const sg = sc.segs.find((q) => t >= q.t0 && t < q.t0 + q.dur) ?? sc.segs[sc.segs.length - 1];
      if (sg.hand !== "hold") return null;
      const u = Math.min(1, (t - sg.t0) / sg.dur);
      const x = sg.x0 + (sg.x1 - sg.x0) * u;
      // up from the floor in her hand as she stands, to over her head as she reaches
      const e = u * u * (3 - 2 * u);
      return { x: x + (4 + 12 * e) * s, y: ground - (16 + 184 * e) * s };
    };
    const frame = (now: number) => {
      // Catch up after a slow or throttled frame (a background tab), up to a quarter second.
      const dt = last < 0 ? 0 : Math.min(0.25, (now - last) / 1000);
      last = now;
      const list = bodies.current;

      // Plan the cleanup the moment it starts, from wherever the pieces actually landed.
      if (stepRef.current === 3 && !script.current) {
        script.current = planCleanup(list, simT.current - STEP2_S, cleanX, W, s);
        segIdx.current = -1;
      }
      const sc = script.current;
      if (sc && stepRef.current === 3) {
        const t = simT.current;
        const idx = sc.segs.findIndex((q) => t >= q.t0 && t < q.t0 + q.dur);
        if (idx >= 0 && idx !== segIdx.current) {
          segIdx.current = idx;
          setSeg(sc.segs[idx]);
        }
        for (const ev of sc.evs) {
          if (ev.fired || t < ev.at) continue;
          ev.fired = true;
          const b = list[ev.i];
          if (ev.kind === "pick" && b) {
            if (drag.current?.i === ev.i) drag.current = null;
            b.mode = "carried";
            wakeAround(list, b);
          } else if (ev.kind === "throw" && b) {
            const a1 = Math.round(b.a / (Math.PI * 2)) * Math.PI * 2;
            b.mode = "fly";
            b.fly = { x0: b.x, y0: b.y, a0: b.a, a1, t0: t, dur: 0.5, arc: 70 };
          } else if (ev.kind === "drop" && b) {
            wake(b);
            b.mode = "free";
            b.vx = 40;
            b.vy = 0;
            b.w = 3;
          } else if (ev.kind === "done") {
            setEndX(sc.endX);
            setStep(4);
          }
        }
      }

      if (broke.current) {
        let acc = dt;
        while (acc > 1e-6) {
          const h = Math.min(STEP, acc);
          const hand = stepRef.current === 3 ? handAt(simT.current) : null;
          simulate(list, simT.current, h, floorOn.current ? ground : Infinity, W, H, drag.current, hand);
          simT.current += h;
          acc -= h;
        }
      }
      list.forEach((b, i) => {
        const ink = inkRefs.current[i];
        if (!ink) return;
        if (b.mode === "gone") {
          if (ink.style.display !== "none") {
            ink.style.display = "none";
            const hz = hazeRefs.current[i];
            if (hz) hz.style.display = "none";
          }
          return;
        }
        const tr = bodyTransform(b, sig);
        if (ink.getAttribute("transform") !== tr) {
          ink.setAttribute("transform", tr);
          hazeRefs.current[i]?.setAttribute("transform", tr);
        }
      });
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [running, sig, ground, W, H, s, cleanX]);

  // Grab a piece and throw it.
  const toStage = (e: { clientX: number; clientY: number }) => {
    const r = svgRef.current?.getBoundingClientRect();
    return r ? { x: e.clientX - r.left, y: e.clientY - r.top } : { x: 0, y: 0 };
  };
  const grab = (i: number, e: React.PointerEvent) => {
    const b = bodies.current[i];
    if (!b || b.mode !== "free") return;
    e.preventDefault();
    lastTouch.current = performance.now();
    if (stepRef.current === 1) setPuzzling(true);
    wakeAround(bodies.current, b);
    setHeld(i);
    const p = toStage(e);
    drag.current = { i, ox: p.x - b.x, oy: p.y - b.y, px: p.x, py: p.y, vx: 0, vy: 0, t: e.timeStamp };
    const move = (ev: PointerEvent) => {
      const d = drag.current;
      if (!d) return;
      const q = toStage(ev);
      const now = ev.timeStamp;
      const dt = Math.max(0.008, (now - d.t) / 1000);
      d.vx = d.vx * 0.4 + ((q.x - d.px) / dt) * 0.6;
      d.vy = d.vy * 0.4 + ((q.y - d.py) / dt) * 0.6;
      d.px = q.x;
      d.py = q.y;
      d.t = now;
    };
    const up = (ev: PointerEvent) => {
      const d = drag.current;
      if (d) {
        const held = bodies.current[d.i];
        // A pointer that stopped before letting go drops the piece instead of throwing it.
        const still = ev.timeStamp - d.t > 80;
        const cap = (v: number) => Math.max(-3200, Math.min(3200, v));
        if (held) {
          held.pressed = false;
          // Judge the drop where the pointer let go, not where the last frame drew it.
          const lx = d.px - d.ox;
          const ly = d.py - d.oy;
          if (Math.hypot(lx - held.p0x, ly - held.p0y) < SNAP) {
            held.x = lx;
            held.y = ly;
            // Close enough: it clicks back into its spot on the wall, like a puzzle piece.
            const a1 = Math.round(held.a / (Math.PI * 2)) * Math.PI * 2;
            held.mode = "fly";
            held.fly = { x0: held.x, y0: held.y, a0: held.a, a1, t0: simT.current, dur: 0.2, arc: 0 };
          } else {
            held.vx = still ? 0 : cap(d.vx);
            held.vy = still ? 0 : cap(d.vy);
            held.w += (still ? 0 : d.vx) * 0.004;
          }
        }
      }
      lastTouch.current = performance.now();
      drag.current = null;
      setHeld(null);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
  };

  const skip = () => {
    progress.set(1);
    broke.current = true;
    floorOn.current = false;
    bodies.current.forEach((b) => (b.mode = "gone"));
    setStep(FINAL);
  };
  // Seen it already this visit (you came back from a project): no intro, straight to the end.
  const resumed = useRef(false);
  useEffect(() => {
    if (resumed.current || !resume || !seenThisVisit()) return;
    resumed.current = true;
    skip();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resume]);
  useEffect(() => {
    if (step < FINAL) return;
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      /* private mode: it just plays again next time */
    }
  }, [step]);

  const sigTransform = sig ? `translate(${sig.ox} ${sig.oy}) scale(${sig.k})` : undefined;

  // Where the figure is and what it's doing.
  // She hauls from wherever the cleanup left her, stepping back a little; skipped, she stands on the left.
  const startX = endX ?? (g ? g.present.x + HAUL_BACK * g.s : cleanX);
  useEffect(() => {
    walkFrom.current = startX;
  }, [startX]);
  const lay = g && cardGrid(W, H, ground, g.charH, g.s, g.row);
  // Before the pull the cards wait just past the right edge, out of sight until she pulls.
  const cardWait = lay ? W - Math.min(...lay.slots.map((sl) => sl.x)) + 40 : 0;
  // she ends the haul in the middle of her lane, right beside the work
  const present = g ? (g.row ? (LANE * g.s) / 2 : g.present.x) : 0;
  // She walks backward to just right of her spot; the pull's hop and the turn carry
  // her the last of the way.
  // The pull ends with her a touch left of where she leaned: the thumbs up picks up there.
  const walkTo = present + PULL_END * s;
  useEffect(() => {
    walkS.current = Math.max(0.6, (startX - walkTo) / (WALKBACK_PX * WALK_SPEED * s));
  }, [startX, walkTo, s]);
  const side: Face = g?.row ? "right" : "front";
  const act: { x: number; pose: Pose; face: Face; dur: number; ease?: "linear" } =
    step <= 1
      ? // Waiting behind the door.
        { x: doorX, pose: "idle", face: "left", dur: 0 }
      : step === 2
        ? // The door swings open and she's already crouching to the first piece, eyes down.
          { x: doorX, pose: "reach1", face: "front", dur: 0 }
        : step === 3
          ? seg
            ? { x: seg.x1, pose: seg.pose, face: seg.face, dur: seg.x1 !== seg.x0 ? seg.dur : 0.2 }
            : { x: cleanX, pose: "reach1", face: "front", dur: 0 }
          : step === 4
            ? { x: endX ?? cleanX, pose: "hello", face: "front", dur: 0.2 }
            : step === 5
              ? // Walk back to her spot with the chains, pull the whole lot in, turn to you.
                haul === "walk"
                ? { x: walkTo, pose: "walkback", face: side, dur: walkS.current, ease: "linear" }
                : haul === "lean"
                  ? { x: walkTo, pose: "pull", face: side, dur: 0 }
                  : haul === "turn"
                    ? { x: present, pose: "turn", face: side, dur: 0 }
                    : haul === "thumbs"
                      ? { x: present, pose: "thumbs", face: "front", dur: 0 }
                      : { x: present, pose: "talk", face: "front", dur: 0 }
              : step === 6
                ? { x: present, pose: "present", face: side, dur: 0.2 }
                : step === 9
                  ? { x: present, pose: "bye", face: "front", dur: 0.2 }
                  : // talking, she shifts her weight; once it's over she stands still
                    { x: present, pose: "talk", face: "front", dur: 0.2 };
  // Her feet glide to wherever the scene puts her: at her walking pace when she walks.
  const actX = act.x;
  const actDur = reduce ? 0 : act.dur;
  const actEase = act.ease ?? (step <= 3 ? "linear" : ([0.3, 0.1, 0.4, 1] as const));
  useEffect(() => {
    if (!g) return;
    if (!actDur || figX.get() === 0) {
      figX.set(actX);
      return;
    }
    const c = animate(figX, actX, { duration: actDur, ease: actEase });
    return () => c.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [actX, actDur, step, haul, figX, !!g]);
  useEffect(() => {
    scaleMv.set(s);
    floorMv.set(ground);
  }, [s, ground, scaleMv, floorMv]);
  // Her fists move with the pose: at her sides, out on the chains, swinging as she walks.
  const pose = act.pose;
  useEffect(() => {
    const [dx, up] = HANDS[pose] ?? HANDS_DOWN;
    handDx.set(dx);
    handUp.set(up);
  }, [pose, handDx, handUp]);

  // From the wave to the turn, the chains stay in her hand: they follow the footage frame by frame.
  useEffect(() => {
    if (reduce || (step !== 4 && step !== 5) || (step === 5 && (haul === "thumbs" || haul === "say"))) return;
    const t0 = performance.now();
    let raf = 0;
    const tick = () => {
      const sec = (performance.now() - t0) / 1000;
      let hand: [number, number];
      if (step === 4) hand = HELLO_HANDS[Math.min(HELLO_HANDS.length - 1, Math.floor(sec * CLIP_FPS))];
      else if (haul === "lean") hand = PULL_HANDS[PULL_SEQ[Math.min(PULL_SEQ.length - 1, Math.floor(sec * PULL_FPS))]];
      else if (haul === "turn") hand = TURN_HANDS[Math.min(TURN_HANDS.length - 1, Math.floor(sec * CLIP_FPS))];
      else {
        const n = WALK_HANDS.length;
        hand = WALK_HANDS[((Math.floor(walkFrame.get()) % n) + n) % n];
      }
      handDx.set(hand[0]);
      handUp.set(hand[1]);
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(raf);
  }, [step, haul, reduce, handDx, handUp, walkFrame]);

  // After the intro, hovering over her opens the door to asking her things.
  const line =
    step >= FINAL && hovered
      ? "hey, failenn connected her brain to me. ask me anything."
      : step === 4 && waved
        ? "let me show you some of my work."
        : step === 5 && haul !== "say"
          ? undefined
          : LINES[step];
  // What she says sits right above her head, kept on the page and off the cards.
  const bubbleW = g?.narrow ? 170 : 200;
  const herX = act.x;
  const rigLeft = g ? herX - (RIG_W / 2) * g.s : 0;
  const bubbleLeft = g
    ? Math.min(W - 10 - bubbleW - rigLeft, Math.max(10 - rigLeft, (RIG_W * g.s) / 2 - bubbleW / 2))
    : 0;

  // The Very work, four case studies: the app (with the mobile SDK and the liveness app),
  // the design system and agent set-ups, the web SDK, and the branding.
  const very = (title: string, video: string, bg?: string): DeckItem => ({
    title,
    project: { title, href: "", cover: "", video: `/very/${video}.mp4?v=2`, bg },
  });
  const deck: DeckItem[] = [
    very("Very app, SDK and liveness", "very-product", "#1e1e20"),
    very("Very design system and agents", "very-agents", "#ecede8"),
    very("Very web SDK", "very-web-sdk", "#ecede8"),
    very("Very branding", "very-branding"),
  ];

  const piecePaint = (p: Piece, haze: boolean) => ({
    d: STROKES[p.stroke].d,
    fill: "none",
    stroke: INK_DARK,
    strokeWidth: (haze ? HAZE_W * 0.6 : INK_W) * STROKES[p.stroke].w,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    // Draw only this piece's stretch of its stroke. Offset rather than a leading
    // zero-length dash, which round caps would draw as a stray dot.
    strokeDasharray: `${p.len} 100000`,
    strokeDashoffset: -p.start,
  });

  const canW = CAN_H * CAN_ASPECT;

  return (
    <section ref={boxRef} aria-label="Intro" className="relative h-[100svh] min-h-[560px] w-full overflow-hidden">
      <ClipPreload />
      <p className="sr-only" aria-live="polite">
        {line ?? ""}
      </p>

      {g && sig && (
        <>
          {/* the wall and the ground, in page pixels */}
          <svg
            ref={svgRef}
            aria-hidden
            className="pointer-events-none absolute inset-0 z-[2] h-full w-full touch-none overflow-visible"
            viewBox={`0 0 ${W} ${H}`}
          >
            <g transform={sigTransform} visibility="hidden">
              <path ref={fullRef} d={SIG} fill="none" />
              {STROKES.map((st, i) => (
                <path
                  key={i}
                  ref={(el) => {
                    strokeRefs.current[i] = el;
                  }}
                  d={st.d}
                  fill="none"
                />
              ))}
            </g>

            {total > 0 && step === 0 && (
              <g transform={sigTransform}>
                {[false].map((haze) => {
                  let from = 0;
                  return (
                    <g key={String(haze)} >
                      {STROKES.map((st, i) => {
                        const at = from;
                        from += lens[i];
                        return <SprayStroke key={i} d={st.d} w={st.w} len={lens[i]} from={at} progress={progress} total={total} haze={haze} />;
                      })}
                    </g>
                  );
                })}
              </g>
            )}

            {step > 0 && pieces.length > 0 && !reduce && (
              <>
                {held !== null && pieces[held] && (
                  <motion.g
                    transform={sigTransform}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0.16, 0.32, 0.16] }}
                    transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <path {...piecePaint(pieces[held], false)} />
                  </motion.g>
                )}
                <g>
                  {pieces.map((p, i) => (
                    <g
                      key={i}
                      ref={(el) => {
                        inkRefs.current[i] = el;
                      }}
                      transform={sigTransform}
                    >
                      <path {...piecePaint(p, false)} />
                      {/* a fatter invisible line so the thin paint is easy to grab */}
                      <path
                        {...piecePaint(p, false)}
                        strokeWidth={22 / sig.k}
                        stroke="transparent"
                        pointerEvents={step < 5 ? "stroke" : "none"}
                        className="cursor-grab active:cursor-grabbing"
                        onPointerDown={(e) => grab(i, e)}
                      />
                    </g>
                  ))}
                </g>
              </>
            )}

            {/* the can: nozzle tip pinned to the wet end of the line, mist where it hits */}
            {total > 0 && !reduce && (
              <motion.g style={{ x: canX, y: canY }} animate={{ opacity: step === 0 ? 1 : 0 }} transition={{ duration: 0.3 }}>
                                <g transform="rotate(-24)">
                  {canArt ? (
                    <image
                      href={CAN_SRC}
                      x={-CAN_NOZZLE.x * canW}
                      y={-CAN_NOZZLE.y * CAN_H}
                      width={canW}
                      height={CAN_H}
                      onError={() => setCanArt(false)}
                    />
                  ) : (
                    <>
                      <rect x={-2.5} y={0} width={5} height={5} rx={1} fill={INK_DARK} />
                      <rect x={-6} y={5} width={12} height={8} rx={2} fill="#3b3a38" />
                      <rect x={-10} y={13} width={20} height={40} rx={4} fill="#7a6c93" />
                      <rect x={-8} y={23} width={16} height={12} fill="#efe9dc" opacity={0.85} />
                    </>
                  )}
                </g>
              </motion.g>
            )}
          </svg>

          {/* the work comes in on strings from her hands: it waits at the right edge while
              she leans back, then glides in as she hauls, all in one motion */}
          {lay &&
            (step >= 5 || (step === 4 && waved)) &&
            deck.map((item, k) => (
              <HauledCard
                key={item.title}
                item={item}
                slot={lay.slots[k]}
                cw={lay.cw}
                stage={W}
                wait={cardWait}
                pull={pull}
                spray={spray}
                handX={handX}
                handY={handY}
                phase={step === 4 ? "spray" : step === 5 && (haul === "walk" || haul === "lean") ? "pull" : "landed"}
                reduce={reduce}
                index={k}
                count={deck.length}
              />
            ))}

          {/* the can sprays the chains on, from her hands out past the edge */}
          {lay && step === 4 && waved && !reduce && (
            <ChainCan
              handX={handX}
              handY={handY}
              spray={spray}
              ends={lay.slots.slice(0, deck.length).map((sl) => ({ x: sl.x + cardWait, y: sl.y + (lay.cw * 9) / 32 }))}
              stage={W}
              canW={CAN_H * CAN_ASPECT}
            />
          )}

          {/* a door sprayed onto the wall behind the rubble as the last letters land:
              it opens for her, shuts behind her, and goes when the floor does */}
          {!reduce && step >= 1 && step < 5 && (
            <SprayDoor x={doorX} ground={ground} s={g.s} open={step === 2} canW={CAN_H * CAN_ASPECT} />
          )}

          {/* the figure */}
          {/* she stays in colour while the rest of the site is black and white */}
          <motion.div
            aria-hidden
            data-keep-colour
            className={`absolute left-0 top-0 z-30 ${step >= FINAL ? "pointer-events-auto" : "pointer-events-none"}`}
            style={{ x: figLeft }}
            initial={reduce ? false : { y: ground - g.charH, opacity: 0 }}
            onPointerEnter={() => setHovered(true)}
            onPointerLeave={() => setHovered(false)}
            // once it's over she stands lower, near the bottom of the page
            animate={{ y: (step >= FINAL ? H - END_FEET : ground) - g.charH, opacity: step < 2 && !reduce ? 0 : 1 }}
            transition={{
              duration: 0,
              y: { duration: step >= FINAL && !reduce ? 0.6 : 0, ease: EASE },
              // she appears in the doorway as the door swings open
              opacity: { duration: 0.2, delay: step === 2 && !reduce ? DOOR_OPEN_S * 0.6 : 0 },
            }}
          >
            <div>
            <div className="origin-top-left" style={{ transform: `scale(${g.s})` }}>
              <ClipFigure
                pose={step >= FINAL && hovered ? "waveLoop" : act.pose}
                // the door and the cleanup are one run of footage: it mustn't restart between them
                poseKey={step === 2 || step === 3 ? 300 : step * 100}
                face={act.face}
                reduce={reduce}
                drive={act.pose === "walkback" ? walkFrame : undefined}
              />
            </div>
            {line && (
              <motion.div
                key={line}
                className={`absolute whitespace-normal rounded-[14px] border border-[#1c1b1a]/15 bg-white px-3 py-2 text-center font-mono text-[12px] lowercase leading-snug text-[#1c1b1a] shadow-[0_8px_20px_-10px_rgba(0,0,0,0.35)] ${
                  g.narrow ? "w-[170px]" : "w-[200px] text-[13px]"
                }`}
                style={{ left: bubbleLeft, bottom: RIG_H + 4 * g.s + 14 }}
                initial={reduce ? false : { opacity: 0, y: 6, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.25, ease: EASE }}
              >
                <Typed text={line} instant={reduce} />
              </motion.div>
            )}
            </div>
          </motion.div>

          <div className="absolute bottom-5 right-5 z-50 flex items-center gap-3">
            {puzzling && step === 1 && (
              <button
                type="button"
                onClick={() => setPuzzling(false)}
                className="rounded-full border border-[#1c1b1a]/15 bg-white/80 px-4 py-1.5 font-mono text-xs lowercase text-[#1c1b1a] backdrop-blur hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1c1b1a]"
              >
                done
              </button>
            )}
            {step >= FINAL && (
              <motion.span
                className="font-mono text-xs lowercase text-[#1c1b1a]/60"
                initial={reduce ? false : { opacity: 0, x: -4 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: reduce ? 0 : 1.2, ease: EASE }}
              >
                scroll →
              </motion.span>
            )}
            <button
              type="button"
              onClick={step < FINAL ? skip : onReplay}
              className="rounded-full border border-[#1c1b1a]/15 bg-white/80 px-4 py-1.5 font-mono text-xs lowercase text-[#1c1b1a] backdrop-blur hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1c1b1a]"
            >
              {step < FINAL ? "skip intro" : "replay"}
            </button>
          </div>
        </>
      )}
    </section>
  );
}

/**
 * Home intro: the signature gets sprayed on, breaks into pieces that fall and
 * heap on the ground, a small rigged figure tries to put some back, gives up,
 * notices the visitor, and pulls out the work.
 */
export function TagIntro({ cards, onDone }: { cards: Cards; onDone?: (done: boolean) => void }) {
  const [run, setRun] = useState(0);
  // only the first showing resumes; "replay" always plays it through
  return <Scene key={run} cards={cards} onDone={onDone} resume={run === 0} onReplay={() => setRun((r) => r + 1)} />;
}
