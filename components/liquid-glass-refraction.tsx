"use client";

import { useEffect, useState, type RefObject } from "react";

/**
 * Builds a displacement map for a pill-shaped element and exposes it as the
 * SVG filter `#lg-refract`. Pixels near the rim sample from further out, so
 * whatever sits behind the bar bends around its edge like a glass lens.
 * Only Chromium runs SVG filters inside backdrop-filter; `enabled` reports
 * whether to add the `lg-refract` class.
 */
export function useLiquidGlassRefraction(target: RefObject<HTMLElement | null>) {
  const [map, setMap] = useState<{ url: string; w: number; h: number } | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const ua = navigator.userAgent;
    const chromium = /Chrome\//.test(ua) && !/Edg\/|OPR\//.test(ua) ? true : /Edg\//.test(ua);
    if (!chromium) return;
    const el = target.current;
    if (!el) return;

    const build = () => {
      const w = Math.round(el.offsetWidth);
      const h = Math.round(el.offsetHeight);
      if (!w || !h) return;
      const scale = 0.5; // half-res map is plenty and keeps this cheap
      const cw = Math.max(2, Math.round(w * scale));
      const ch = Math.max(2, Math.round(h * scale));
      const canvas = document.createElement("canvas");
      canvas.width = cw;
      canvas.height = ch;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      const img = ctx.createImageData(cw, ch);
      const r = ch / 2;
      const band = r * 0.85;
      for (let y = 0; y < ch; y++) {
        for (let x = 0; x < cw; x++) {
          const cx = Math.min(Math.max(x, r), cw - r);
          const dx = x - cx;
          const dy = y - r;
          const len = Math.hypot(dx, dy) || 1;
          const edge = r - len; // distance in from the rim
          let m = 0;
          if (edge >= 0 && edge < band) m = Math.pow(1 - edge / band, 2.2);
          const i = (y * cw + x) * 4;
          img.data[i] = 128 + (dx / len) * m * 127;
          img.data[i + 1] = 128 + (dy / len) * m * 127;
          img.data[i + 2] = 128;
          img.data[i + 3] = 255;
        }
      }
      ctx.putImageData(img, 0, 0);
      setMap({ url: canvas.toDataURL(), w, h });
      setEnabled(true);
    };

    build();
    const ro = new ResizeObserver(build);
    ro.observe(el);
    return () => ro.disconnect();
  }, [target]);

  const filter = map ? (
    <svg aria-hidden width="0" height="0" className="absolute" colorInterpolationFilters="sRGB">
      <defs>
        <filter id="lg-refract" x="0" y="0" width={map.w} height={map.h} filterUnits="userSpaceOnUse">
          <feImage href={map.url} x="0" y="0" width={map.w} height={map.h} preserveAspectRatio="none" result="map" />
          <feDisplacementMap in="SourceGraphic" in2="map" scale={Math.min(70, map.h * 1.1)} xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
    </svg>
  ) : null;

  return { enabled, filter };
}
