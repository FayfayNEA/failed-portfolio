"use client";

import { useEffect, useState } from "react";

const PING_MS = 15_000;

function viewerId() {
  try {
    const have = sessionStorage.getItem("fa-viewer");
    if (have) return have;
    const id = crypto.randomUUID();
    sessionStorage.setItem("fa-viewer", id);
    return id;
  } catch {
    return crypto.randomUUID();
  }
}

/** Top right: how many people are on the page right now, you included. */
export function PresencePill() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    const id = viewerId();
    let alive = true;
    const ping = async () => {
      if (document.visibilityState !== "visible") return;
      try {
        const res = await fetch("/api/presence", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id }),
        });
        const json = (await res.json()) as { count: number | null };
        if (alive) setCount(json.count);
      } catch {
        // offline: keep the last count
      }
    };
    const leave = () => navigator.sendBeacon?.("/api/presence", new Blob([JSON.stringify({ id, leave: true })], { type: "application/json" }));
    ping();
    const timer = setInterval(ping, PING_MS);
    document.addEventListener("visibilitychange", ping);
    window.addEventListener("pagehide", leave);
    return () => {
      alive = false;
      clearInterval(timer);
      document.removeEventListener("visibilitychange", ping);
      window.removeEventListener("pagehide", leave);
    };
  }, []);

  const n = Math.max(1, count ?? 1);
  const label = n === 1 ? "just you here" : `${n} people here now`;

  // Per the sketch: "who's here" over a row of open circles, one per person, you first.
  return (
    <div className="fixed right-5 top-4 z-[95] flex flex-col items-end gap-1.5 font-mono text-[11px] lowercase text-[#1c1b1a] md:text-xs">
      <span>(who&apos;s here)</span>
      <span className="flex gap-1" aria-hidden>
        {Array.from({ length: Math.min(n, 6) }, (_, i) => (
          <span key={i} className={`h-3.5 w-3.5 rounded-full border-[1.5px] border-[#1c1b1a] ${i === 0 ? "bg-[#1c1b1a]" : "bg-white"}`} />
        ))}
        {n > 6 && <span className="leading-[14px]">+{n - 6}</span>}
      </span>
      <span className="sr-only" aria-live="polite">
        {label}
      </span>
    </div>
  );
}
