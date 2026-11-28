"use client";

import { useState } from "react";

type Decision = { decision: string; chose: string; alt: string; why: string };

/**
 * The stack decisions as one chart you can open up: each row is what I chose over what,
 * and clicking it shows why. One open at a time.
 */
export function BuddyStackChart({ rows }: { rows: Decision[] }) {
  const [open, setOpen] = useState(0);
  return (
    <div data-no-sketch className="mx-auto mb-10 w-full max-w-[min(960px,100%)]">
      <ul className="flex flex-col gap-1">
        {rows.map((r, i) => {
          const isOpen = open === i;
          return (
            <li key={r.decision}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="group flex w-full items-baseline gap-3 py-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1c1b1a]"
              >
                <span className="text-[1rem] text-[#1c1b1a]">{r.chose}</span>
                <span className="text-[0.85rem] text-zinc-400">over</span>
                <span className="text-[0.85rem] text-zinc-400 line-through">{r.alt}</span>
                <span aria-hidden className={`ml-auto text-zinc-400 transition-transform group-hover:text-[#1c1b1a] ${isOpen ? "rotate-45" : ""}`}>
                  +
                </span>
              </button>
              <div className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                <p className="overflow-hidden text-[0.9rem] leading-relaxed text-zinc-600">
                  <span className="block pb-3">{r.why}</span>
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
