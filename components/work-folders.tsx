"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { FolderProject } from "@/components/screen-print-home";
import { ProjectCard } from "@/components/project-card";
import { SketchFrame, sketchPath } from "@/components/sketch-frame";

type Section = { label: string; href?: string; projects: FolderProject[] };

const EASE = [0.22, 0.8, 0.24, 1] as const;

type Spot = { x: number; y: number; w: number };
/** Each folder's scribble is seeded by its name, so it holds still. */
const seedOf = (label: string) => [...label].reduce((a, c) => a * 31 + c.charCodeAt(0), 7) % 100000;
/** A folder's back and tab, sketched, in a 112 × 84 box. */
const folderBack = (seed: number) =>
  sketchPath([[2, 84], [2, 12], [7, 12], [10, 2], [49, 2], [53, 12], [110, 12], [110, 84]], seed, 1.1);
/** The front flap, sketched. */
const folderFront = (seed: number) => sketchPath([[0, 24], [112, 24], [112, 84], [0, 84]], seed + 5, 1.1);
/** How big the cards come out of a folder, as a share of the most the space allows. */
const CARD_SCALE = 0.88;

/** Lay the open folder's projects out loosely over the page, a little off the grid. */
function spread(n: number, W: number, H: number, top: number): Spot[] {
  const cols = n <= 4 ? 2 : 3;
  const rows = Math.ceil(n / cols);
  // well spread out, so each piece has room of its own
  const gap = 64;
  // The work comes out of a folder smaller than the space allows, with room round it.
  const w = Math.max(120, Math.min((W - gap * (cols + 1)) / cols, ((H - top - gap * (rows + 1)) / rows) * (16 / 9)) * CARD_SCALE);
  const h = (w * 9) / 16;
  // each card sits in the middle of its own share of the page, so they spread right out
  const cellW = (W - gap * (cols + 1)) / cols;
  const cellH = (H - top - gap * (rows + 1)) / rows;
  return Array.from({ length: n }, (_, i) => {
    const c = i % cols;
    const r = Math.floor(i / cols);
    // a small, fixed wobble so it looks set down by hand
    const jx = ((i * 37) % 5) * 4 - 8;
    const jy = ((i * 53) % 5) * 5 - 10;
    return {
      x: gap + c * (cellW + gap) + (cellW - w) / 2 + jx,
      y: top + gap + r * (cellH + gap) + Math.max(0, (cellH - h) / 2) + jy,
      w,
    };
  });
}

/**
 * Everything that isn't product design, as folders on one page. Open a folder
 * and its projects spill out over the page. Drag them around, pull a corner to
 * make one bigger or smaller, click one to open it.
 */
export function WorkFolders({ sections }: { sections: Section[] }) {
  const reduce = useReducedMotion() ?? false;
  const ref = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState<{ w: number; h: number } | null>(null);
  const [open, setOpen] = useState<string | null>(null);
  const [spots, setSpots] = useState<Spot[]>([]);
  const [front, setFront] = useState<number | null>(null);
  /** Where the open folder sits, so its cards come out of it and go back into it. */
  const [origin, setOrigin] = useState({ x: 0, y: 0 });
  const folderRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const dragged = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const read = () => setBox({ w: el.clientWidth, h: el.clientHeight });
    read();
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const section = sections.find((s) => s.label === open);
  const FOLDERS_H = 150;

  const choose = (label: string) => {
    if (open === label || !box) {
      setOpen(null);
      return;
    }
    const s = sections.find((x) => x.label === label);
    const el = folderRefs.current[label];
    const root = ref.current;
    if (el && root) {
      const a = el.getBoundingClientRect();
      const b = root.getBoundingClientRect();
      setOrigin({ x: a.left - b.left + a.width / 2, y: a.top - b.top + a.height / 2 });
    }
    setSpots(spread(s?.projects.length ?? 0, box.w, box.h, FOLDERS_H));
    setFront(null);
    setOpen(label);
  };


  const resize = (i: number, e: React.PointerEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const startX = e.clientX;
    const startW = spots[i].w;
    const max = (box?.w ?? 1200) * 0.8;
    const move = (ev: PointerEvent) => {
      const w = Math.max(140, Math.min(max, startW + (ev.clientX - startX)));
      setSpots((all) => all.map((s, k) => (k === i ? { ...s, w } : s)));
    };
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  };

  return (
    <div ref={ref} className="relative h-full w-full overflow-hidden lowercase">
      <div className="absolute left-0 right-0 top-[44px] flex justify-center gap-8 md:gap-14">
        {sections.map((s) => {
          const isOpen = open === s.label;
          return (
            <div key={s.label} className="flex flex-col items-center gap-2">
              <button
                ref={(el) => {
                  folderRefs.current[s.label] = el;
                }}
                type="button"
                aria-expanded={isOpen}
                aria-label={`${s.label} folder, ${s.projects.length} projects`}
                onClick={() => choose(s.label)}
                className="relative h-[72px] w-[96px] rounded-[6px] outline-none focus-visible:ring-2 focus-visible:ring-[#1c1b1a] focus-visible:ring-offset-2 md:h-[84px] md:w-[112px]"
                style={{ perspective: 500 }}
              >
                {/* drawn, not filled: the back with its tab, and the front flap that tips open */}
                <svg aria-hidden viewBox="-4 -4 120 92" className="absolute inset-0 h-full w-full overflow-visible">
                  <path d={folderBack(seedOf(s.label))} fill="#fff" stroke="#1c1b1a" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <motion.svg
                  aria-hidden
                  viewBox="-4 -4 120 92"
                  className="absolute inset-0 h-full w-full overflow-visible"
                  style={{ transformOrigin: "50% 100%" }}
                  animate={{ rotateX: isOpen ? -30 : 0 }}
                  transition={{ duration: 0.3, ease: EASE }}
                >
                  <path d={folderFront(seedOf(s.label))} fill="#fff" stroke="#1c1b1a" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" />
                </motion.svg>
              </button>
              <span className="font-mono text-xs text-[#1c1b1a]">{s.label}</span>
            </div>
          );
        })}
      </div>

      {!section && (
        <p className="absolute inset-x-0 top-[52%] text-center font-mono text-xs text-[#1c1b1a]/45">open a folder</p>
      )}

      <AnimatePresence>
        {section &&
          section.projects.map((p, i) => {
            const spot = spots[i];
            if (!spot) return null;
            return (
              <motion.div
                key={`${section.label}-${p.href}`}
                className="absolute"
                style={{ left: spot.x, top: spot.y, width: spot.w, zIndex: front === i ? 30 : 10 + i }}
                drag
                dragMomentum={false}
                dragConstraints={ref}
                dragElastic={0.05}
                onDragStart={() => {
                  dragged.current = true;
                  setFront(i);
                }}
                onPointerDown={() => {
                  dragged.current = false;
                  setFront(i);
                }}
                onClickCapture={(e) => {
                  // A drag that ends over the card shouldn't also open it.
                  if (dragged.current) {
                    e.preventDefault();
                    e.stopPropagation();
                  }
                }}
                initial={reduce ? false : { x: origin.x - spot.x - spot.w / 2, y: origin.y - spot.y, scale: 0.2, opacity: 0 }}
                animate={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                exit={reduce ? { opacity: 0 } : { x: origin.x - spot.x - spot.w / 2, y: origin.y - spot.y, scale: 0.2, opacity: 0, transition: { duration: 0.3, ease: EASE } }}
                transition={{ duration: 0.7, delay: reduce ? 0 : i * 0.06, ease: EASE }}
              >
                <ProjectCard project={p} title={p.title} />
                <SketchFrame
                  w={spot.w}
                  h={(spot.w * 9) / 16}
                  r={3}
                  seed={i * 131 + section.label.length * 17}
                  at={reduce ? 0 : 0.55 + i * 0.08}
                  on
                  reduce={reduce}
                />
                {/* pull this corner to make the card bigger or smaller */}
                <span
                  role="presentation"
                  onPointerDown={(e) => resize(i, e)}
                  className="absolute -bottom-1.5 -right-1.5 h-4 w-4 cursor-nwse-resize rounded-full border border-[#1c1b1a]/30 bg-white"
                />
              </motion.div>
            );
          })}
      </AnimatePresence>
    </div>
  );
}
