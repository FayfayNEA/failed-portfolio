"use client";

import { useEffect, useId, useRef, useState } from "react";

/* ── Ink palette ────────────────────────────────────────────────────────── */
export const INK_DARK = "#1c1b1a";
export const INK_WHITE = "#ffffff";
export const MESH = "#ece7d6"; // open mesh, where ink passes through

/* ── SVG filter: rough ink edges + speckled coverage ────────────────────── */
export function InkFilters() {
  return (
    <svg aria-hidden width="0" height="0" className="absolute">
      <defs>
        <filter id="sp-ink" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="2" xChannelSelector="R" yChannelSelector="G" result="rough" />
          <feColorMatrix
            in="noise"
            type="matrix"
            values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -8 0 0 0 6.1"
            result="speck"
          />
          <feComposite in="rough" in2="speck" operator="in" />
        </filter>
        {/* overspray: soft blur broken up into spray-can speckle */}
        <filter id="sp-spray" x="-20%" y="-30%" width="140%" height="160%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="9" result="blur" />
          <feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="1" seed="4" result="dots" />
          <feColorMatrix in="dots" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -9 0 0 0 5.2" result="mask" />
          <feComposite in="blur" in2="mask" operator="in" />
        </filter>
      </defs>
    </svg>
  );
}

/** Where paint runs off the bottom of the letters, as share of the tag width, and run length. */
const DRIPS: [number, number][] = [
  [0.06, 0.55], [0.13, 0.3], [0.27, 0.7], [0.36, 0.22], [0.47, 0.45],
  [0.58, 0.33], [0.66, 0.62], [0.78, 0.26], [0.86, 0.5], [0.95, 0.38],
];

/** Block-letter colours, after a marker piece: warm fill, grey 3D extrusion, black line. */
const FILL_TOP = "#ef5a1c";
const FILL_BOTTOM = "#ffc93a";
const SIDE_NEAR = "#c3c5c8";
const SIDE_FAR = "#6f7276";
const EXTRUDE_STEPS = 9;

/**
 * The name as a graffiti piece across the whole screen: overspray, a white
 * cut line, a grey 3D extrusion, a black outline, a warm gradient face,
 * drips and an arrow swoosh. SVG text with textLength so it spans the same
 * share of the screen whatever the font metrics. `stencil` draws the whole
 * silhouette as open mesh, as it looks on the screen before ink.
 */
export function Tag({
  w,
  h,
  narrow,
  stencil,
  fontClass,
  compact = false,
}: {
  w: number;
  h: number;
  narrow: boolean;
  stencil: boolean;
  fontClass: string;
  /** Fill the box's width and let the piece spill past its height, for small spots. */
  compact?: boolean;
}) {
  const lines = narrow ? ["Failenn", "Aselta"] : ["Failenn Aselta"];
  const span = w * (compact ? 0.9 : narrow ? 0.78 : 0.68);
  const size = compact ? w * 0.15 : narrow ? Math.min(w * 0.31, h * 0.18) : Math.min(w * 0.12, h * 0.3);
  const lineGap = size * 0.98;
  const cx = w / 2;
  const cy = h / 2 - size * 0.12;
  const firstY = cy - ((lines.length - 1) * lineGap) / 2 + size * 0.32;
  const lastY = firstY + (lines.length - 1) * lineGap;
  const angle = narrow ? -10 : -7;
  const rad = (angle * Math.PI) / 180;
  const line = Math.max(2.5, size * 0.035); // black outline weight
  const cut = line + Math.max(4, size * 0.05); // white cut line around everything
  // 3D extrusion direction, down and to the right in the tag's frame
  const ex = size * 0.014;
  const ey = size * 0.02;
  const depthX = ex * EXTRUDE_STEPS;
  const depthY = ey * EXTRUDE_STEPS;

  const lineX = (i: number) => cx + (narrow ? (i === 0 ? -w * 0.02 : w * 0.04) : 0);
  const lineLen = (i: number) => (narrow ? span * (i === 0 ? 1 : 0.86) : span);
  const id = useId().replace(/:/g, "");

  const sy = lastY + size * 0.26;
  const sx0 = cx - span * 0.46;
  const sx1 = cx + span * 0.44;
  const swoosh = `M ${sx0} ${sy - size * 0.02} C ${cx - span * 0.2} ${sy + size * 0.2}, ${cx + span * 0.2} ${sy + size * 0.12}, ${sx1} ${sy - size * 0.1}`;
  const arrow = `M ${sx1 - size * 0.16} ${sy - size * 0.24} L ${sx1 + size * 0.04} ${sy - size * 0.12} L ${sx1 - size * 0.12} ${sy + size * 0.06}`;

  const lastLen = lineLen(lines.length - 1);
  const lastStart = lineX(lines.length - 1) - lastLen / 2;
  const drips = DRIPS.map(([fx, fl]) => {
    const x = lastStart + fx * lastLen;
    const y0 = lastY + (x - cx) * Math.tan(rad) - size * 0.12;
    return { x, y0, len: size * fl * 0.6, wd: size * 0.05 };
  });

  const words = (paint: React.SVGProps<SVGTextElement>, dx = 0, dy = 0) =>
    lines.map((l, i) => (
      <text
        key={`${l}-${dx}-${dy}`}
        x={lineX(i) + dx}
        y={firstY + i * lineGap + dy}
        textAnchor="middle"
        fontSize={size}
        textLength={lineLen(i)}
        lengthAdjust="spacingAndGlyphs"
        strokeLinejoin="round"
        {...paint}
      >
        {l}
      </text>
    ));

  // Everything that makes the outer silhouette: face + full extrusion + swoosh.
  const silhouette = (color: string, sw: number) => (
    <>
      {Array.from({ length: EXTRUDE_STEPS + 1 }, (_, k) => (
        <g key={k}>{words({ fill: color, stroke: color, strokeWidth: sw }, ex * k, ey * k)}</g>
      ))}
      <path d={swoosh} fill="none" stroke={color} strokeWidth={size * 0.09 + sw} strokeLinecap="round" />
      <path d={arrow} fill="none" stroke={color} strokeWidth={size * 0.09 + sw} strokeLinecap="round" strokeLinejoin="round" />
    </>
  );

  const rotate = `rotate(${angle} ${cx} ${cy})`;

  if (stencil) {
    return (
      <svg aria-hidden className={`pointer-events-none absolute inset-0 h-full w-full ${fontClass}`} viewBox={`0 0 ${w} ${h}`} style={{ overflow: "visible" }}>
        <g transform={rotate}>{silhouette(MESH, line * 2)}</g>
        {drips.map((d, i) => (
          <rect key={i} x={d.x - d.wd / 2 - line} y={d.y0} width={d.wd + line * 2} height={d.len + line} rx={d.wd / 2 + line} fill={MESH} />
        ))}
      </svg>
    );
  }

  return (
    <svg aria-hidden className={`pointer-events-none absolute inset-0 h-full w-full ${fontClass}`} viewBox={`0 0 ${w} ${h}`} style={{ overflow: "visible" }}>
      <defs>
        <linearGradient id={`tag-face-${id}`} gradientUnits="userSpaceOnUse" x1="0" y1={firstY - size * 0.75} x2="0" y2={lastY + size * 0.05}>
          <stop offset="0" stopColor={FILL_TOP} />
          <stop offset="0.55" stopColor="#f88a24" />
          <stop offset="1" stopColor={FILL_BOTTOM} />
        </linearGradient>
        <linearGradient id={`tag-side-${id}`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={depthX} y2={depthY}>
          <stop offset="0" stopColor={SIDE_NEAR} />
          <stop offset="1" stopColor={SIDE_FAR} />
        </linearGradient>
      </defs>

      {/* overspray haze */}
      <g transform={rotate} filter="url(#sp-spray)" opacity={0.28}>
        {silhouette(INK_DARK, cut * 2.2)}
      </g>

      <g filter="url(#sp-ink)">
        <g transform={rotate}>
          {/* white cut line around the whole piece */}
          {silhouette(INK_WHITE, cut * 2)}
          {/* black outline of the extrusion's back edge */}
          {words({ fill: INK_DARK, stroke: INK_DARK, strokeWidth: line * 2 }, depthX, depthY)}
          {/* grey extrusion, far to near */}
          {Array.from({ length: EXTRUDE_STEPS }, (_, j) => {
            const k = EXTRUDE_STEPS - j;
            const t = k / EXTRUDE_STEPS;
            const shade = mix(SIDE_NEAR, SIDE_FAR, t);
            return <g key={k}>{words({ fill: shade, stroke: shade, strokeWidth: line * 0.6 }, ex * k, ey * k)}</g>;
          })}
          {/* swoosh: black body with a gradient core */}
          <path d={swoosh} fill="none" stroke={INK_DARK} strokeWidth={size * 0.09} strokeLinecap="round" />
          <path d={swoosh} fill="none" stroke={`url(#tag-face-${id})`} strokeWidth={size * 0.09 - line * 2} strokeLinecap="round" />
          <path d={arrow} fill="none" stroke={INK_DARK} strokeWidth={size * 0.09} strokeLinecap="round" strokeLinejoin="round" />
          <path d={arrow} fill="none" stroke={FILL_BOTTOM} strokeWidth={size * 0.09 - line * 2} strokeLinecap="round" strokeLinejoin="round" />
          {/* face: black line under the gradient fill */}
          {words({ fill: `url(#tag-face-${id})`, stroke: INK_DARK, strokeWidth: line * 2, paintOrder: "stroke" })}
          {/* small white shines on the face */}
          {words({ fill: "none", stroke: "rgba(255,255,255,0.55)", strokeWidth: Math.max(1, line * 0.45), strokeDasharray: `${size * 0.05} ${size * 0.6}` }, -line * 0.6, -line * 0.6)}
        </g>
        {/* drips run straight down off the face */}
        {drips.map((d, i) => (
          <g key={i}>
            <rect x={d.x - d.wd / 2 - line} y={d.y0} width={d.wd + line * 2} height={d.len + line} rx={d.wd / 2 + line} fill={INK_DARK} />
            <circle cx={d.x} cy={d.y0 + d.len} r={d.wd * 0.85 + line} fill={INK_DARK} />
            <rect x={d.x - d.wd / 2} y={d.y0} width={d.wd} height={d.len} rx={d.wd / 2} fill={FILL_BOTTOM} />
            <circle cx={d.x} cy={d.y0 + d.len} r={d.wd * 0.85} fill={FILL_BOTTOM} />
          </g>
        ))}
      </g>
    </svg>
  );
}

function mix(a: string, b: string, t: number) {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return `rgb(${pa.map((v, i) => Math.round(v + (pb[i] - v) * t)).join(",")})`;
}


/**
 * The tag sized to whatever box it sits in. Render <InkFilters /> once on
 * the page alongside it.
 */
export function SizedTag({ fontClass, className, style }: { fontClass: string; className?: string; style?: React.CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState<{ w: number; h: number } | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const read = () => setBox({ w: el.clientWidth, h: el.clientHeight });
    read();
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={ref} className={className} style={style} aria-hidden>
      {box && box.w > 0 && <Tag w={box.w} h={box.h} narrow={false} stencil={false} fontClass={fontClass} compact />}
    </div>
  );
}
