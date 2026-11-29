"use client";

import { useId, useState } from "react";

/**
 * The project's details, folded away: one quiet "more information" button that opens how
 * long it took, what I did, what it cost and what was used. Keeps the top of a case study
 * to the work itself.
 */
export function MoreInfo({ rows }: { rows: { label: string; value: string }[] }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className="mx-auto mb-10 flex w-full max-w-[min(960px,100%)] flex-col items-center">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className="group flex items-center gap-2 rounded-full px-3 py-1.5 text-[14px] lowercase text-zinc-600 transition-colors hover:text-[#1c1b1a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1c1b1a]"
      >
        more information
        <span aria-hidden className={`text-zinc-400 transition-transform duration-200 ${open ? "rotate-45" : ""}`}>
          +
        </span>
      </button>
      <div
        id={id}
        className={`grid w-full transition-[grid-template-rows] duration-300 ease-out ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
      >
        <div className="overflow-hidden">
          <dl className="flex flex-wrap justify-center gap-x-16 gap-y-8 pt-6 lg:gap-x-24">
            {rows.map(({ label, value }) => (
              <div key={label}>
                <dt className="text-[13px] lowercase text-zinc-400">{label}</dt>
                <dd className="mt-1.5 whitespace-pre-line text-[0.875rem] leading-snug text-zinc-950">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
