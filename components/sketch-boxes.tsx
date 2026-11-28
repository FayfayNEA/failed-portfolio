"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { sketchLoop } from "@/components/sketch-frame";

/** Boxes drawn with a border, ring or shadow: these get a pen line instead. */
const BOXES = '[class*="rounded"]:is([class*="border"], [class*="ring-"], [class*="shadow-"])';
const SVG_NS = "http://www.w3.org/2000/svg";

/**
 * Every outlined box on the page is redrawn as one quick, messy pen line, the same as
 * the project cards: its own border, ring, shadow and fill go, and a scribbled loop goes round
 * it. Pills, buttons, form fields and the project cards (which draw their own) are left,
 * as is anything inside a piece marked `data-no-sketch-inside`.
 */
export function SketchBoxes() {
  const pathname = usePathname();
  useEffect(() => {
    const done = new Map<HTMLElement, { svg: SVGSVGElement; ro: ResizeObserver }>();
    // the line runs just inside the box, so a box that clips its corners still shows all of it
    const draw = (el: HTMLElement, svg: SVGSVGElement, seed: number) => {
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      const r = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0;
      svg.setAttribute("width", String(w));
      svg.setAttribute("height", String(h));
      svg.firstElementChild?.setAttribute("d", sketchLoop(w, h, seed, Math.min(r, 40), -2, 0.3));
    };
    const scan = () => {
      document.querySelectorAll<HTMLElement>(BOXES).forEach((el, i) => {
        if (done.has(el) || el.closest("[data-no-sketch]")) return;
        // some pieces keep their own drawn insides: the pen line goes round them only
        if (el.parentElement?.closest("[data-no-sketch-inside]")) return;
        if (el.matches("button, a, input, select, textarea, img, video, iframe, nav *")) return;
        if (/\brounded-full\b/.test(el.className.toString())) return;
        if (el.offsetWidth < 80 || el.offsetHeight < 40) return;
        // a frame round a video is the video's own: no pen line on it
        if (el.querySelector("video, iframe") && !el.innerText.trim()) return;
        const cs = getComputedStyle(el);
        if (cs.position === "static") el.style.position = "relative";
        el.style.borderColor = "transparent";
        el.style.boxShadow = "none";
        // no fills anywhere: the box is just its pen line on the page
        el.style.background = "transparent";
        el.style.backdropFilter = "none";
        const svg = document.createElementNS(SVG_NS, "svg");
        svg.setAttribute("aria-hidden", "true");
        svg.style.cssText = "position:absolute;left:0;top:0;overflow:visible;pointer-events:none;z-index:1";
        const path = document.createElementNS(SVG_NS, "path");
        path.setAttribute("fill", "none");
        path.setAttribute("stroke", "#1c1b1a");
        path.setAttribute("stroke-width", "1.5");
        path.setAttribute("stroke-opacity", "1");
        path.setAttribute("stroke-linecap", "round");
        path.setAttribute("stroke-linejoin", "round");
        svg.appendChild(path);
        el.appendChild(svg);
        const seed = i * 97 + 13;
        draw(el, svg, seed);
        const ro = new ResizeObserver(() => draw(el, svg, seed));
        ro.observe(el);
        done.set(el, { svg, ro });
      });
    };
    // The page fills in as it loads and as sections come into view: look again a few times.
    const timers = [100, 600, 1500, 3000].map((ms) => setTimeout(scan, ms));
    const mo = new MutationObserver(() => scan());
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      timers.forEach(clearTimeout);
      mo.disconnect();
      done.forEach(({ svg, ro }, el) => {
        ro.disconnect();
        svg.remove();
        el.style.borderColor = "";
        el.style.boxShadow = "";
        el.style.background = "";
        el.style.backdropFilter = "";
      });
    };
  }, [pathname]);
  return null;
}
