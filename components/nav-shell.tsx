"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { PathCrumb } from "@/components/path-crumb";
import { markVisited } from "@/lib/visit";
import { SketchBoxes } from "@/components/sketch-boxes";
import { cn } from "@/lib/cn";
import {
  isArchivedProductDesignPath,
  markGalleryShowAll,
} from "@/lib/gallery-show-all";


/**
 * Full-bleed routes: nav floats over content (no top padding).
 */
function isFullBleed(pathname: string) {
  return pathname === "/" || pathname === "/teatimer" || pathname === "/orb" || pathname.startsWith("/work/fither");
}

function isLiveToolRoute(pathname: string) {
  return pathname === "/teatimer" || pathname === "/orb" || pathname.startsWith("/work/fither");
}

export function NavShell({ children }: { children: React.ReactNode }) {
  const pathname  = usePathname();
  const fullBleed = isFullBleed(pathname);
  const fitherBg  = pathname.startsWith("/work/fither");
  // Prototype HTML under /tetonic/* keeps parchment; the case study matches site canvas + Buddy sidebar.
  const tetonicProtoBg =
    pathname.startsWith("/tetonic/") && pathname !== "/tetonic";
  const liveTool  = isLiveToolRoute(pathname);
  // Home runs the intro on its own for now: no nav, no social bar.
  const bare      = pathname === "/";

  // Live tool routes are locked to the viewport and don't scroll, so release
  // the reserved scrollbar gutter that would otherwise show a sliver of canvas.
  useEffect(() => {
    if (!liveTool) return;
    document.documentElement.classList.add("no-scroll-gutter");
    return () => document.documentElement.classList.remove("no-scroll-gutter");
  }, [liveTool]);

  // Been anywhere past the home page: going home won't replay the intro.
  useEffect(() => {
    if (pathname !== "/") markVisited();
  }, [pathname]);

  // Visiting a hidden gallery project (Night Terrors, Iris, etc.) so home
  // opens "show all" when they navigate back — even on a first home visit.
  useEffect(() => {
    if (isArchivedProductDesignPath(pathname)) markGalleryShowAll();
  }, [pathname]);

  // Live Tetonic HTML prototypes only: parchment canvas for overscroll / shell match.
  useEffect(() => {
    if (!tetonicProtoBg) return;
    const root = document.documentElement;
    root.style.setProperty("--canvas", "#f5f0e6");
    root.style.setProperty("--canvas-dot", "transparent");
    return () => {
      root.style.removeProperty("--canvas");
      root.style.removeProperty("--canvas-dot");
    };
  }, [tetonicProtoBg]);

  return (
    <>
      {/* No menu anywhere: off the home page, just the path to where you are. */}
      {!bare && <PathCrumb />}
      {/* every outlined box is redrawn as a pen scribble */}
      {!bare && <SketchBoxes />}

      <AnimatePresence mode="wait">
        <motion.div
          key={pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 0.28, ease: [0.4, 0, 0.2, 1] } }}
          exit={{ opacity: 1, transition: { duration: 0 } }}
          className={cn(
            "relative z-[1] flex min-h-full flex-1 flex-col",
            !fullBleed && "pt-[4rem] md:pt-[5rem]",
            liveTool && "h-[100dvh] overflow-hidden",
            fitherBg && "fither-page-canvas",
            tetonicProtoBg && "tetonic-page-canvas",
            pathname === "/teatimer" && "bg-[#faf5ee]",
            pathname === "/orb" && "bg-[#0D0D0D]",
          )}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </>
  );
}
