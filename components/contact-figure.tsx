"use client";

import { useEffect, useRef, useState } from "react";

import { CLIP_REV } from "@/components/tag-intro";

const BYE = { src: `/intro/me/clips/bye@4x.webp?v=${CLIP_REV}-25`, frames: 25, fps: 12 };
const STAND = `/intro/me/clips/idle@4x.webp?v=${CLIP_REV}-1`;

/**
 * Failenn on the contact panel, at full resolution. She leans in and waves once
 * each time the panel comes into view, then stands. While you hover over her
 * she keeps waving; move away and she stands again.
 */
export function ContactFigure({ root, reduce }: { root: React.RefObject<HTMLElement | null>; reduce: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"stand" | "once" | "loop">("stand");
  const [f, setF] = useState(0);

  // Wave once whenever she comes into view.
  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setF(0);
          setMode((m) => (m === "loop" ? m : "once"));
        }
      },
      { root: root.current, threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [root, reduce]);

  useEffect(() => {
    if (mode === "stand") return;
    const id = setInterval(() => {
      setF((v) => {
        if (v + 1 < BYE.frames) return v + 1;
        if (mode === "loop") return 0;
        setMode("stand");
        return v;
      });
    }, 1000 / BYE.fps);
    return () => clearInterval(id);
  }, [mode]);

  const waving = mode !== "stand";
  return (
    <div
      ref={ref}
      aria-hidden
      data-keep-colour
      className="h-[418px] w-[304px] bg-no-repeat"
      onPointerEnter={() => {
        if (reduce) return;
        setF(0);
        setMode("loop");
      }}
      onPointerLeave={() => setMode("stand")}
      style={{
        backgroundImage: `url(${waving ? BYE.src : STAND})`,
        backgroundSize: waving ? `${BYE.frames * 100}% 100%` : "100% 100%",
        backgroundPosition: waving ? `${(f / (BYE.frames - 1)) * 100}% 0` : "0 0",
      }}
    />
  );
}
