"use client";

import { useEffect, useRef, useState } from "react";

import { CLIP_REV, ClipFigure } from "@/components/tag-intro";

const BYE = { src: `/intro/me/clips/bye@4x.webp?v=${CLIP_REV}-25`, frames: 25, fps: 12 };

/**
 * Failenn on the contact panel, at full resolution. She leans in and waves once
 * each time the panel comes into view, then sways on her feet. While you hover over
 * her she keeps waving; move away and she goes back to swaying.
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
      className="relative h-[418px] w-[304px] bg-no-repeat"
      onPointerEnter={() => {
        if (reduce) return;
        setF(0);
        setMode("loop");
      }}
      onPointerLeave={() => setMode("stand")}
      style={
        waving
          ? {
              backgroundImage: `url(${BYE.src})`,
              backgroundSize: `${BYE.frames * 100}% 100%`,
              backgroundPosition: `${(f / (BYE.frames - 1)) * 100}% 0`,
            }
          : undefined
      }
    >
      {/* not waving: swaying on her feet, the same loop she talks in during the intro */}
      {!waving && (
        <div className="absolute bottom-[14px] left-1/2 origin-bottom" style={{ transform: "translateX(-50%) scale(2.55)" }}>
          <ClipFigure pose="talk" poseKey={0} face="front" reduce={reduce} />
        </div>
      )}
    </div>
  );
}
