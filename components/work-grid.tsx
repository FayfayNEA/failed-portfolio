"use client";

import { useState } from "react";
import { ProjectCard } from "@/components/project-card";
import { SketchAround } from "@/components/sketch-frame";
import { HOME_SECTIONS } from "@/lib/home-folders";

type Section = (typeof HOME_SECTIONS)[number];

/**
 * The work after the intro, in the spirit of the Yeezy store: pure white, one even grid,
 * the work as objects with plenty of air, a single word switch for the categories, and
 * almost no interface. The hand-drawn outlines stay; no texture, no mono. "contact" at the
 * end of the switch carries you on to the about and contact panel.
 */
export function WorkGrid({ sections = HOME_SECTIONS, onContact }: { sections?: Section[]; onContact?: () => void }) {
  const [open, setOpen] = useState(sections[0].label);
  const section = sections.find((s) => s.label === open) ?? sections[0];
  return (
    <div className="h-full overflow-y-auto bg-white px-6 pb-16 pt-14 lowercase text-[#1c1b1a] md:px-12">
      <nav aria-label="Work" className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-[14px]">
        {sections.map((s) => (
          <button
            key={s.label}
            type="button"
            aria-pressed={s.label === open}
            onClick={() => setOpen(s.label)}
            className={`transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1c1b1a] ${
              s.label === open ? "text-[#1c1b1a]" : "text-zinc-300 hover:text-zinc-500"
            }`}
          >
            {s.label}
          </button>
        ))}
        {onContact && (
          <button
            type="button"
            onClick={onContact}
            className="text-zinc-300 transition-colors hover:text-zinc-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1c1b1a]"
          >
            contact
          </button>
        )}
      </nav>

      <ul className="mx-auto mt-16 grid max-w-[1400px] grid-cols-2 gap-x-10 gap-y-16 md:grid-cols-3 lg:grid-cols-4 md:gap-x-14 md:gap-y-20">
        {section.projects.map((p, i) => (
          <li key={p.href} className="flex flex-col items-center">
            <Tile project={p} seed={i * 37 + section.label.length * 11} />
            <p className="mt-4 text-center text-[13px] text-[#1c1b1a]">{p.title.toLowerCase()}</p>
          </li>
        ))}
      </ul>

      <footer className="mt-24 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[12px] text-zinc-500">
        <a href="mailto:failennaselta@gmail.com" className="hover:text-[#1c1b1a]">email</a>
        <a href="https://www.linkedin.com/in/fa%C3%ADlenn-aselta/" className="hover:text-[#1c1b1a]">linkedin</a>
        <a href="https://github.com/FayfayNEA" className="hover:text-[#1c1b1a]">github</a>
        <a href="/failenn-resume.pdf" className="hover:text-[#1c1b1a]">resume</a>
      </footer>
    </div>
  );
}

/** One piece of work with the hand-drawn line round it. */
function Tile({ project, seed }: { project: Section["projects"][number]; seed: number }) {
  return (
    <SketchAround seed={seed} radius={18} wild={0.5} className="block w-full">
      <span className="block w-full">
        <ProjectCard project={project} title={project.title} radius={18} nameOnHover={false} />
      </span>
    </SketchAround>
  );
}
