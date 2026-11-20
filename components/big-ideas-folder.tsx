"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { BIG_IDEAS, type BigIdea } from "@/lib/big-ideas";
import { cn } from "@/lib/cn";

const EASE = [0.22, 0.8, 0.24, 1] as const;
const TONE = { back: "#a393c2", front: "#bdb0d8", tab: "#9686b8" };

/**
 * A folder holding every iteration of the site. Hovering peeks the newest
 * three; opening it shows them all, and any one can be viewed large.
 */
export function BigIdeasFolder({ className }: { className?: string }) {
  const [peek, setPeek] = useState(false);
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const folderRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (selected !== null) setSelected(null);
        else {
          setOpen(false);
          folderRef.current?.focus();
        }
      } else if (selected !== null && e.key === "ArrowRight") {
        setSelected((s) => (s === null ? s : Math.min(BIG_IDEAS.length - 1, s + 1)));
      } else if (selected !== null && e.key === "ArrowLeft") {
        setSelected((s) => (s === null ? s : Math.max(0, s - 1)));
      }
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, selected]);

  const close = () => {
    setOpen(false);
    setSelected(null);
    folderRef.current?.focus();
  };

  const top3 = BIG_IDEAS.slice(0, 3);
  const current = selected !== null ? BIG_IDEAS[selected] : null;

  return (
    <>
      <div
        className={cn("relative w-[132px]", className)}
        onPointerEnter={(e) => e.pointerType === "mouse" && setPeek(true)}
        onPointerLeave={(e) => e.pointerType === "mouse" && setPeek(false)}
      >
        <div className="relative h-[100px]" style={{ perspective: 600 }}>
          <div className="absolute left-[5%] top-0 h-[22%] w-[40%] rounded-t-[6px]" style={{ background: TONE.tab }} />
          <div className="absolute inset-x-0 bottom-0 top-[12%] rounded-[7px] shadow-[0_10px_20px_-10px_rgba(0,0,0,0.35)]" style={{ background: TONE.back }} />
          <AnimatePresence>
            {peek &&
              top3.map((idea, i) => {
                const k = i - 1;
                return (
                  <motion.div
                    key={idea.image}
                    aria-hidden
                    className="pointer-events-none absolute left-1/2 top-[20%] w-[118px] rounded-[3px] bg-white p-1 shadow-[0_8px_18px_-8px_rgba(0,0,0,0.4)]"
                    style={{ marginLeft: -59 }}
                    initial={{ y: 10, x: 0, rotate: 0, opacity: 0 }}
                    // the folder sits in a corner on desktop, so the fan leans left
                    animate={{ y: -78 + Math.abs(k) * 10, x: k * 64 - 34, rotate: k * 9, opacity: 1 }}
                    exit={{ y: 10, x: 0, rotate: 0, opacity: 0, transition: { duration: 0.15 } }}
                    transition={{ delay: i * 0.04, duration: 0.3, ease: EASE }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={idea.image} alt="" className="aspect-[16/10] w-full rounded-[2px] object-cover" />
                  </motion.div>
                );
              })}
          </AnimatePresence>
          <motion.button
            ref={folderRef}
            type="button"
            onClick={() => setOpen(true)}
            onFocus={() => setPeek(true)}
            onBlur={() => setPeek(false)}
            aria-haspopup="dialog"
            aria-label={`Big ideas, ${BIG_IDEAS.length} iterations of this site`}
            className="absolute inset-x-0 bottom-0 top-[24%] z-[2] rounded-[7px] outline-none focus-visible:ring-2 focus-visible:ring-[#1c1b1a] focus-visible:ring-offset-2"
            style={{
              background: `linear-gradient(180deg, ${TONE.front}, ${TONE.back})`,
              transformOrigin: "50% 100%",
              boxShadow: "inset 0 1px 0 rgba(255,255,255,0.45)",
            }}
            animate={{ rotateX: peek ? -24 : 0 }}
            transition={{ duration: 0.3, ease: EASE }}
          >
            <span className="absolute bottom-2 right-2.5 font-mono text-[10px] text-white/90">{BIG_IDEAS.length}</span>
          </motion.button>
        </div>
        <p className="mt-1.5 text-center font-mono text-xs lowercase text-[#1c1b1a]">big ideas</p>
      </div>

      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label="Big ideas"
                className="fixed inset-0 z-[200] flex flex-col bg-white/80 backdrop-blur-xl"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex shrink-0 items-center justify-between px-5 pb-3 pt-5 md:px-10 md:pt-8">
                  <div className="font-mono lowercase text-[#1c1b1a]">
                    <p className="text-sm">big ideas</p>
                    <p className="text-[11px] text-[#6b6862]">every direction this site has tried, newest first</p>
                  </div>
                  <button
                    ref={closeRef}
                    type="button"
                    onClick={selected !== null ? () => setSelected(null) : close}
                    className="rounded-full border border-black/10 bg-white px-3 py-1 font-mono text-xs lowercase text-[#1c1b1a] hover:bg-[#f4f4f2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1c1b1a]"
                  >
                    {selected !== null ? "back" : "close"}
                  </button>
                </div>

                <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-10 md:px-10">
                  {current ? (
                    <IdeaLarge
                      idea={current}
                      index={selected!}
                      onPrev={() => setSelected((s) => (s === null ? s : Math.max(0, s - 1)))}
                      onNext={() => setSelected((s) => (s === null ? s : Math.min(BIG_IDEAS.length - 1, s + 1)))}
                    />
                  ) : (
                    <ul className="mx-auto grid max-w-[1200px] grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                      {BIG_IDEAS.map((idea, i) => (
                        <motion.li
                          key={idea.image}
                          initial={{ opacity: 0, y: 14 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.05 + i * 0.05, duration: 0.35, ease: EASE }}
                        >
                          <button
                            type="button"
                            onClick={() => setSelected(i)}
                            className="group block w-full rounded-[6px] bg-white p-2 text-left shadow-[0_1px_1px_rgba(0,0,0,0.1),0_12px_28px_-14px_rgba(0,0,0,0.35)] outline-none transition-transform duration-300 hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-[#1c1b1a]"
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={idea.image} alt={`${idea.title}, screenshot`} className="aspect-[16/10] w-full rounded-[3px] object-cover object-top" />
                            <div className="px-1 pb-1 pt-2.5 font-mono lowercase">
                              <div className="flex items-baseline justify-between gap-3 text-xs text-[#1c1b1a]">
                                <span>{idea.title}</span>
                                <span className="shrink-0 text-[10px] text-[#8a8782]">{formatDate(idea.date)}</span>
                              </div>
                              <p className="mt-1 text-[11px] normal-case leading-relaxed text-[#6b6862]">{idea.note}</p>
                            </div>
                          </button>
                        </motion.li>
                      ))}
                    </ul>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}

function IdeaLarge({ idea, index, onPrev, onNext }: { idea: BigIdea; index: number; onPrev: () => void; onNext: () => void }) {
  return (
    <div className="mx-auto flex max-w-[1100px] flex-col items-center">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={idea.image}
        alt={`${idea.title}, screenshot`}
        className="max-h-[70dvh] w-auto max-w-full rounded-[6px] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.45)]"
      />
      <div className="mt-4 flex w-full max-w-[720px] items-start justify-between gap-4 font-mono lowercase text-[#1c1b1a]">
        <div>
          <p className="text-sm">
            {idea.title} <span className="text-[11px] text-[#8a8782]">{formatDate(idea.date)}</span>
          </p>
          <p className="mt-1 text-xs normal-case leading-relaxed text-[#6b6862]">{idea.note}</p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button type="button" onClick={onPrev} disabled={index === 0} className={NAV_BTN} aria-label="Newer idea">
            ←
          </button>
          <button type="button" onClick={onNext} disabled={index === BIG_IDEAS.length - 1} className={NAV_BTN} aria-label="Older idea">
            →
          </button>
        </div>
      </div>
    </div>
  );
}

function formatDate(d: string) {
  const [y, m, day] = d.split("-").map(Number);
  return new Date(y, m - 1, day).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }).toLowerCase();
}

const NAV_BTN =
  "h-8 w-8 rounded-full border border-black/10 bg-white text-sm text-[#1c1b1a] hover:bg-[#f4f4f2] disabled:opacity-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1c1b1a]";
