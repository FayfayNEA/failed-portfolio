"use client";

import { useState } from "react";

type Decision = { decision: string; chose: string; alt: string; why: string };

/**
 * The stack decisions as a row of buttons, one per choice. Pick one and it says what it
 * beat and why, in a line or two.
 */
export function BuddyStackChart({ rows }: { rows: Decision[] }) {
  const [open, setOpen] = useState(0);
  const r = rows[open];
  return (
    <div data-no-sketch className="mx-auto mb-10 flex w-full max-w-[min(820px,100%)] flex-col items-center">
      <div role="tablist" aria-label="Stack decisions" className="flex flex-wrap justify-center gap-2">
        {rows.map((row, i) => (
          <button
            key={row.decision}
            type="button"
            role="tab"
            aria-selected={open === i}
            onClick={() => setOpen(i)}
            className={`rounded-full px-4 py-2 text-[15px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1c1b1a] ${
              open === i ? "sketch-pill text-[#1c1b1a]" : "text-zinc-400 hover:text-zinc-700"
            }`}
          >
            {row.chose}
          </button>
        ))}
      </div>
      <div role="tabpanel" className="mt-5 min-h-[5.5rem] text-center">
        <p className="text-[0.9rem] text-zinc-400">
          over <span className="line-through">{r.alt}</span>
        </p>
        <p className="mx-auto mt-2 max-w-[52ch] text-[1rem] leading-relaxed text-zinc-700">{r.why}</p>
      </div>
    </div>
  );
}
