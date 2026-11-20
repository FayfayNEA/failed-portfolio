"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, animate, motion } from "framer-motion";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { INK_DARK, InkFilters, Tag } from "@/components/graffiti-tag";

/* ── Ink palette ────────────────────────────────────────────────────────── */
const EMULSION = "#5b6aa3"; // blue photo emulsion on the screen

const STORAGE_KEY = "fa-printed-v2";
const EASE = [0.22, 0.8, 0.24, 1] as const;

export type FolderProject = {
  title: string;
  href: string;
  /** Still image, also the video poster. */
  cover: string;
  video?: string;
  /** "contain" for website screenshots, so the whole page shows instead of a crop. */
  fit?: "cover" | "contain";
  /** A video that isn't 16:9 shows whole, on this colour, instead of cropped. */
  bg?: string;
  /** Where in the video it starts and rests, seconds. */
  start?: number;
};
export type HomeFolder = {
  label: string;
  /** Category page, when one exists. Without it the folder only opens. */
  href?: string;
  tone: "blue" | "yellow" | "red" | "black";
  projects: FolderProject[];
};

const FOLDER_TONES: Record<HomeFolder["tone"], { back: string; front: string; tab: string; label?: string }> = {
  // Full-strength primaries, Miró not pastel, plus one black.
  blue: { back: "#1b3fa0", front: "#2552c4", tab: "#163587" },
  yellow: { back: "#f2b705", front: "#ffcb1f", tab: "#dba503" },
  red: { back: "#c81e1e", front: "#e32b24", tab: "#ad1818" },
  black: { back: "#111111", front: "#2a2a2a", tab: "#000000" },
};

type Phase = "press" | "lift" | "board";

export type Layout = {
  W: number;
  H: number;
  folderW: number;
  folderH: number;
  narrow: boolean;
  /** Folder centers in reading order: top-left, top-right, bottom-left, bottom-right. */
  spots: { x: number; y: number }[];
  /** Inset of the screen frame from the board edge. */
  frameInset: number;
};

const LABEL_H = 24;

function computeLayout(W: number, H: number): Layout {
  const narrow = W < 640;
  const folderW = Math.round(Math.min(168, Math.max(92, W * 0.13)));
  const folderH = Math.round(folderW * 0.76);
  const blockH = folderH + LABEL_H;
  const padX = narrow ? 14 : Math.max(28, W * 0.06);
  const padY = narrow ? 14 : Math.max(24, H * 0.07);
  const xL = padX + folderW / 2;
  const xR = W - padX - folderW / 2;
  const yT = padY + blockH / 2;
  const yB = H - padY - blockH / 2;
  return {
    W, H, narrow, folderW, folderH,
    frameInset: narrow ? 10 : 22,
    spots: [
      { x: xL, y: yT },
      { x: xR, y: yT },
      { x: xL, y: yB },
      { x: xR, y: yB },
    ],
  };
}

function safeGet(key: string) {
  try {
    return window.sessionStorage.getItem(key);
  } catch {
    return null;
  }
}
function safeSet(key: string, value: string | null) {
  try {
    if (value === null) window.sessionStorage.removeItem(key);
    else window.sessionStorage.setItem(key, value);
  } catch {
    /* storage blocked: the print just plays again */
  }
}

/* ── Project card media ─────────────────────────────────────────────────── */
function CardMedia({ project }: { project: FolderProject }) {
  const contain = project.fit === "contain";
  const cls = `h-full w-full ${contain ? "object-contain p-[6%]" : "object-cover"}`;
  return (
    <div className="aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-[#ececea]">
      {project.video ? (
        <video
          src={project.video}
          poster={project.cover}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={project.title}
          className={cls}
        />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={project.cover} alt={project.title} draggable={false} className={cls} />
      )}
    </div>
  );
}

/* ── Folder: opens on hover and fans out its top three projects ────────── */
export function Folder({
  folder,
  index,
  delay,
  center,
  layout,
  open,
  setOpen,
}: {
  folder: HomeFolder;
  index: number;
  center: { x: number; y: number };
  layout: Layout;
  open: boolean;
  setOpen: (v: boolean) => void;
  /** Seconds before the folder pops in. Defaults to a stagger by index. */
  delay?: number;
}) {
  const router = useRouter();
  const lastPointer = useRef<string>("mouse");
  const tone = FOLDER_TONES[folder.tone];
  const { folderW: fw, folderH: fh } = layout;
  const cardW = Math.round(fw * (layout.narrow ? 0.82 : 0.95));
  const cardH = Math.round(cardW * 0.75 + 26);
  // Top-row folders drop their papers down onto the board, bottom-row ones lift them up.
  const down = center.y < layout.H / 2;
  const top3 = folder.projects.slice(0, 3);
  // Keep the fan inside the board.
  const spread = cardW * (layout.narrow ? 0.66 : 0.8);
  const folderLeft = center.x - fw / 2;
  const fanLeft = folderLeft + fw / 2 - cardW / 2 - spread;
  const fanRight = folderLeft + fw / 2 + cardW / 2 + spread;
  const shift = Math.max(0, 6 - fanLeft) - Math.max(0, fanRight - (layout.W - 6));

  const onFolderClick = () => {
    // Mouse users already opened it by hovering, so a click goes to the category.
    if (lastPointer.current === "mouse" && folder.href && open) {
      router.push(folder.href);
      return;
    }
    setOpen(!open);
  };

  return (
    <motion.div
      className="absolute"
      style={{ left: center.x - fw / 2, top: center.y - (fh + LABEL_H) / 2, width: fw, zIndex: open ? 40 : 20 }}
      initial={{ opacity: 0, scale: 0.5, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: delay ?? 0.35 + index * 0.08, type: "spring", stiffness: 380, damping: 32 }}
      // Pointer events, not mouse events: a tap fires a fake mouseenter that would
      // open the folder right before the click toggles it shut again.
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
    >
      <div className="relative" style={{ height: fh, perspective: 600 }}>
        <div className="absolute left-[5%] top-0 h-[22%] w-[40%] rounded-t-[6px]" style={{ background: tone.tab }} />
        <div className="absolute inset-x-0 bottom-0 top-[12%] rounded-[7px] shadow-[0_10px_20px_-10px_rgba(0,0,0,0.35)]" style={{ background: tone.back }} />

        <motion.div
          aria-hidden
          className="absolute left-[10%] right-[10%] top-[8%] h-[50%] rounded-[3px] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.12)]"
          animate={{ y: open ? 6 : 0, opacity: open ? 0 : 1 }}
          transition={{ duration: 0.2 }}
        />

        <AnimatePresence>
          {open &&
            top3.map((p, i) => {
              const k = i - 1;
              const x = fw / 2 - cardW / 2 + k * spread + shift;
              const lift = fh * 0.45 + cardH * 0.55 - Math.abs(k) * 12;
              const y = down ? fh * 0.62 + Math.abs(k) * 10 : -lift;
              return (
                <motion.div
                  key={p.href}
                  className="absolute"
                  style={{ left: x, top: down ? 0 : fh * 0.2, width: cardW, zIndex: down ? 60 : 1 }}
                  initial={{ y: down ? 0 : fh * 0.1, rotate: 0, opacity: 0 }}
                  animate={{ y, rotate: k * (down ? -7 : 8), opacity: 1 }}
                  exit={{ y: down ? 0 : fh * 0.1, rotate: 0, opacity: 0, transition: { duration: 0.16 } }}
                  transition={{ delay: i * 0.04, duration: 0.32, ease: EASE }}
                  whileHover={{ rotate: 0, scale: 1.05, zIndex: 70 }}
                >
                  <Link
                    href={p.href}
                    className="group block rounded-[4px] bg-white p-[5px] pb-0 shadow-[0_1px_1px_rgba(0,0,0,0.12),0_10px_22px_-8px_rgba(0,0,0,0.35)] outline-none focus-visible:ring-2 focus-visible:ring-[#1c1b1a] focus-visible:ring-offset-2"
                    onFocus={() => setOpen(true)}
                  >
                    <CardMedia project={p} />
                    <div className="flex h-[26px] items-center truncate font-mono text-[10px] lowercase text-[#1c1b1a] md:text-[11px]">
                      {p.title}
                    </div>
                  </Link>
                </motion.div>
              );
            })}
        </AnimatePresence>

        <motion.button
          type="button"
          aria-expanded={open}
          aria-label={`${folder.label} folder${folder.href ? ", click again to open the category" : ""}`}
          onPointerDown={(e) => (lastPointer.current = e.pointerType)}
          onClick={onFolderClick}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => {
            if (e.key === "Escape") setOpen(false);
          }}
          className="absolute inset-x-0 bottom-0 top-[24%] z-[2] rounded-[7px] outline-none focus-visible:ring-2 focus-visible:ring-[#1c1b1a] focus-visible:ring-offset-2"
          style={{
            background: `linear-gradient(180deg, ${tone.front}, ${tone.back})`,
            transformOrigin: "50% 100%",
            boxShadow: "inset 0 1px 0 rgba(255,255,255,0.45), 0 -1px 0 rgba(0,0,0,0.04)",
          }}
          animate={{ rotateX: open ? -24 : 0 }}
          transition={{ duration: 0.3, ease: EASE }}
        />
      </div>
      <div className="flex h-6 items-center justify-center whitespace-nowrap font-mono text-[11px] lowercase text-[#1c1b1a] md:text-xs">
        {folder.href ? (
          <Link href={folder.href} className="rounded-full px-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1c1b1a]">
            {folder.label}
          </Link>
        ) : (
          <span>{folder.label}</span>
        )}
      </div>
    </motion.div>
  );
}

/* ── The page ───────────────────────────────────────────────────────────── */
export function ScreenPrintHome({
  folders,
  computerSrc,
  tagFontClass,
}: {
  folders: HomeFolder[];
  computerSrc: string;
  tagFontClass: string;
}) {
  const boardRef = useRef<HTMLDivElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const phaseRef = useRef<Phase | null>(null);
  const [layout, setLayout] = useState<Layout | null>(null);
  const [phase, setPhase] = useState<Phase | null>(null);
  const [inked, setInked] = useState(0); // how far the squeegee has pushed ink, 0..1
  const [blade, setBlade] = useState(0); // where the squeegee is right now
  const [openFolder, setOpenFolder] = useState<number | null>(null);
  const [vp, setVp] = useState<{ w: number; h: number } | null>(null);

  useLayoutEffect(() => {
    const read = () => setVp({ w: window.innerWidth, h: window.innerHeight });
    read();
    window.addEventListener("resize", read);
    return () => window.removeEventListener("resize", read);
  }, []);

  useLayoutEffect(() => {
    const el = boardRef.current;
    if (!el) return;
    const measure = () => setLayout(computeLayout(el.clientWidth, el.clientHeight));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    // Storage and media queries only exist on the client, so this has to run
    // after hydration rather than in a lazy initializer.
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    /* eslint-disable react-hooks/set-state-in-effect */
    if (safeGet(STORAGE_KEY) || reduced) {
      setInked(1);
      setBlade(1);
      phaseRef.current = "board";
      setPhase("board");
    } else {
      phaseRef.current = "press";
      setPhase("press");
    }
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  const finish = useCallback(() => {
    if (phaseRef.current !== "press") return;
    phaseRef.current = "lift";
    safeSet(STORAGE_KEY, "1");
    setPhase("lift");
    window.setTimeout(() => {
      phaseRef.current = "board";
      setPhase("board");
    }, 700);
  }, []);

  const pullTo = useCallback(
    (v: number) => {
      const clamped = Math.min(1, Math.max(0, v));
      setBlade(clamped);
      setInked((i) => Math.max(i, clamped));
      // While a finger is still down, wait for release before lifting the screen.
      if (clamped >= 0.97 && !dragging.current) finish();
    },
    [finish],
  );

  const autoPull = useCallback(() => {
    if (phase !== "press") return;
    animate(blade, 1, {
      duration: 1.2 * (1 - blade) + 0.2,
      ease: [0.45, 0, 0.3, 1],
      onUpdate: pullTo,
    });
  }, [phase, blade, pullTo]);

  const progressFromEvent = (clientY: number) => {
    const r = screenRef.current?.getBoundingClientRect();
    if (!r) return 0;
    return (clientY - r.top) / r.height;
  };

  const onPointerDown = (e: React.PointerEvent) => {
    if (phase !== "press") return;
    dragging.current = true;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    pullTo(progressFromEvent(e.clientY));
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging.current) return;
    pullTo(progressFromEvent(e.clientY));
  };
  const onPointerUp = () => {
    dragging.current = false;
    if (inked >= 0.97) finish();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (phase !== "press") return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      autoPull();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      pullTo(blade + 0.1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      pullTo(blade - 0.1);
    }
  };

  const reprint = () => {
    safeSet(STORAGE_KEY, null);
    setInked(0);
    setBlade(0);
    setOpenFolder(null);
    phaseRef.current = "press";
    setPhase("press");
  };

  const skip = () => {
    setInked(1);
    setBlade(1);
    finish();
  };

  const onBoard = phase === "board";
  const screenVisible = phase === "press" || phase === "lift";
  const inset = layout?.frameInset ?? 20;
  const frame = layout?.narrow ? 12 : 18; // aluminium frame thickness
  const toBoard = -(inset + frame); // shifts mesh content back into board coordinates

  // Desktop: the board is the screen of the big chrome CRT photo, sized so the
  // monitor fills the viewport. Phone: a drawn chrome bezel, since the photo's
  // screen is too wide to hold the board in portrait.
  const desktop = vp !== null && vp.w >= 768;
  let crt: { img: React.CSSProperties; screen: React.CSSProperties } | null = null;
  if (vp && desktop) {
    const imgW = Math.min((0.88 * vp.w) / CRT_SCREEN.w, (vp.h - 110) / (CRT_SCREEN.h * CRT_RATIO));
    const imgH = imgW * CRT_RATIO;
    const sw = CRT_SCREEN.w * imgW;
    const sh = CRT_SCREEN.h * imgH;
    const sl = (vp.w - sw) / 2;
    const st = Math.max(78, (vp.h - sh) / 2 + 26);
    crt = {
      img: { left: sl - CRT_SCREEN.l * imgW, top: st - CRT_SCREEN.t * imgH, width: imgW, height: imgH },
      screen: { left: sl, top: st, width: sw, height: sh, borderRadius: Math.round(imgW * 0.011) },
    };
  }

  return (
    <main className="relative w-full overflow-clip bg-white">
      <InkFilters />
      <h1 className="sr-only">Failenn Aselta, Product Designer who codes</h1>

      <section className="relative h-[100dvh] min-h-[560px] w-full overflow-clip" aria-label="Home">
        {crt ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={computerSrc} alt="" aria-hidden draggable={false} className="pointer-events-none absolute max-w-none select-none" style={crt.img} />
        ) : vp ? (
          <div
            aria-hidden
            className="absolute inset-x-2 bottom-[68px] top-2 rounded-[30px] shadow-[0_1px_0_rgba(255,255,255,0.9)_inset,0_-2px_0_rgba(0,0,0,0.25)_inset,0_18px_40px_-12px_rgba(0,0,0,0.45)]"
            style={{ background: "linear-gradient(150deg, #f1f2f4 0%, #b3b7bc 28%, #e3e5e8 52%, #969a9f 78%, #d4d6d9 100%)" }}
          >
            {["left-3 top-3", "right-3 top-3", "bottom-3 left-3", "bottom-3 right-3"].map((pos) => (
              <span key={pos} className={`absolute h-3 w-3 rounded-full bg-gradient-to-br from-[#f4f4f5] to-[#7d8186] shadow-[inset_0_0_0_1px_rgba(0,0,0,0.35)] ${pos}`} />
            ))}
          </div>
        ) : null}

        <div
          ref={boardRef}
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpenFolder(null);
          }}
          className={`absolute overflow-hidden bg-[#e9ebe6] ${crt ? "" : "inset-x-[30px] bottom-[90px] top-[30px] rounded-[18px]"}`}
          style={{
            ...(crt?.screen ?? {}),
            visibility: vp ? "visible" : "hidden",
            // the glass: dark rim falling off toward the middle, all the way round
            boxShadow: "inset 0 0 0 2px rgba(0,0,0,0.55), inset 0 0 18px rgba(0,0,0,0.45), inset 0 0 90px rgba(0,0,0,0.22)",
          }}
        >
          {layout && phase && (
            <>
              {/* The tag, printed straight onto the board. Hidden under the screen until it lifts. */}
              <div
                className={`absolute inset-0 transition-opacity duration-150 ${phase === "press" ? "opacity-0" : "opacity-100"}`}
                style={{ zIndex: 5 }}
              >
                <Tag w={layout.W} h={layout.H} narrow={layout.narrow} stencil={false} fontClass={tagFontClass} />
              </div>

              {/* The screen: covers the board, hinged at the top, lifts away after the pull */}
              {screenVisible && (
                <div className="absolute" style={{ inset, zIndex: 30, perspective: 1800 }}>
                  <motion.div
                    className="relative h-full w-full"
                    style={{ transformOrigin: "50% 0%" }}
                    initial={{ opacity: 0, y: -18 }}
                    animate={phase === "lift" ? { rotateX: 70, y: -60, opacity: 0 } : { rotateX: 0, y: 0, opacity: 1 }}
                    transition={{ duration: phase === "lift" ? 0.7 : 0.5, ease: EASE }}
                  >
                    <div className="absolute inset-0 rounded-[4px] bg-gradient-to-b from-[#c9ccd0] to-[#a9adb2] shadow-[0_2px_3px_rgba(0,0,0,0.2),0_22px_40px_-12px_rgba(0,0,0,0.4)]" />
                    <div className="absolute -top-2 left-[22%] h-4 w-[8%] rounded-[2px] bg-[#3a3836]" />
                    <div className="absolute -top-2 right-[22%] h-4 w-[8%] rounded-[2px] bg-[#3a3836]" />

                    <div
                      ref={screenRef}
                      role="slider"
                      tabIndex={0}
                      aria-label="Squeegee. Drag down to print, or press Enter."
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={Math.round(inked * 100)}
                      onKeyDown={onKeyDown}
                      onPointerDown={onPointerDown}
                      onPointerMove={onPointerMove}
                      onPointerUp={onPointerUp}
                      onPointerCancel={onPointerUp}
                      className="absolute cursor-grab touch-none select-none overflow-visible outline-none active:cursor-grabbing focus-visible:ring-2 focus-visible:ring-[#1c1b1a] focus-visible:ring-offset-4 focus-visible:ring-offset-[#b5b9be]"
                      style={{ inset: frame }}
                    >
                      <div className="absolute inset-0 overflow-hidden" style={{ background: EMULSION }}>
                        {/* stencil: the tag as open mesh, lined up with where it lands on the board */}
                        <div className="absolute" style={{ left: toBoard, top: toBoard, width: layout.W, height: layout.H }}>
                          <Tag w={layout.W} h={layout.H} narrow={layout.narrow} stencil fontClass={tagFontClass} />
                        </div>
                        {/* ink pushed through behind the blade */}
                        <div className="absolute inset-0" style={{ clipPath: `inset(0 0 ${(1 - inked) * 100}% 0)` }}>
                          <div className="absolute" style={{ left: toBoard, top: toBoard, width: layout.W, height: layout.H }}>
                            <Tag w={layout.W} h={layout.H} narrow={layout.narrow} stencil={false} fontClass={tagFontClass} />
                          </div>
                        </div>
                        <div
                          aria-hidden
                          className="pointer-events-none absolute inset-0 opacity-25 mix-blend-multiply"
                          style={{
                            backgroundImage:
                              "repeating-linear-gradient(0deg, rgba(0,0,0,0.35) 0 1px, transparent 1px 3px), repeating-linear-gradient(90deg, rgba(0,0,0,0.35) 0 1px, transparent 1px 3px)",
                          }}
                        />
                      </div>

                      {/* ink pooled in front of the blade */}
                      <div
                        aria-hidden
                        className="pointer-events-none absolute left-[3%] right-[3%] h-3 rounded-full"
                        style={{
                          top: `calc(${blade * 100}% - 4px)`,
                          background: `linear-gradient(90deg, ${INK_DARK}, #3a3836 40%, ${INK_DARK} 70%, #2c2a29)`,
                          opacity: 1 - inked * 0.6,
                          filter: "url(#sp-ink)",
                        }}
                      />

                      {/* squeegee */}
                      <div
                        aria-hidden
                        className="pointer-events-none absolute"
                        style={{ left: -frame * 0.8, right: -frame * 0.8, top: `calc(${blade * 100}% - 26px)` }}
                      >
                        <div className="mx-auto h-[20px] w-full rounded-t-[4px] bg-gradient-to-b from-[#a87a4c] to-[#8a5f36] shadow-[0_6px_10px_-2px_rgba(0,0,0,0.35)]" />
                        <div className="mx-[2%] h-[6px] rounded-b-[2px] bg-[#2c2a29]" />
                      </div>
                    </div>
                  </motion.div>
                </div>
              )}

              {onBoard &&
                folders.slice(0, 4).map((f, i) => (
                  <Folder
                    key={f.label}
                    folder={f}
                    index={i}
                    center={layout.spots[i]}
                    layout={layout}
                    open={openFolder === i}
                    setOpen={(v) => setOpenFolder((cur) => (v ? i : cur === i ? null : cur))}
                  />
                ))}
            </>
          )}

          {/* scanlines + glass glare, over everything on the screen */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 z-[80]"
            style={{
              borderRadius: "inherit",
              background:
                "linear-gradient(165deg, rgba(255,255,255,0.32) 0%, rgba(255,255,255,0) 30%), repeating-linear-gradient(0deg, rgba(0,0,0,0.035) 0 1px, transparent 1px 3px)",
            }}
          />

          {/* controls, printed small at the bottom of the screen */}
          <div className="absolute inset-x-0 bottom-3 z-[90] flex justify-center font-mono text-[11px] lowercase text-[#4a4845] md:bottom-4 md:text-xs">
            {phase === "press" ? (
              <span className="flex items-center gap-2 rounded-full bg-white/80 py-1 pl-3 pr-1 shadow-[0_2px_8px_-2px_rgba(0,0,0,0.25)]">
                <span className="hidden sm:inline">drag the squeegee down</span>
                <button type="button" onClick={autoPull} className={PILL_BTN}>
                  pull
                </button>
                <button type="button" onClick={skip} className={PILL_BTN}>
                  skip
                </button>
              </span>
            ) : onBoard ? (
              <button type="button" onClick={reprint} className={PILL_BTN}>
                print again
              </button>
            ) : null}
          </div>
        </div>
      </section>
    </main>
  );
}

const CRT_SCREEN = { l: 0.2255, t: 0.259, w: 0.535, h: 0.3325 };
const CRT_RATIO = 1264 / 1670;

const PILL_BTN =
  "rounded-full border border-black/10 bg-white/70 px-3 py-1 text-[#1c1b1a] transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1c1b1a]";
