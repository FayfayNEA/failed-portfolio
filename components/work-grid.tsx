"use client";

import { useEffect, useState } from "react";
import { ProjectCard } from "@/components/project-card";
import { SketchAround } from "@/components/sketch-frame";
import { HOME_SECTIONS } from "@/lib/home-folders";
import { SocialRow } from "@/components/social-icons";

type Section = (typeof HOME_SECTIONS)[number];

/**
 * The work after the intro, in the spirit of the Yeezy store: pure white, one even grid,
 * the work as objects with plenty of air, a single word switch for the categories, and
 * almost no interface. The hand-drawn outlines stay; no texture, no mono. "contact" at the
 * end of the switch carries you on to the about and contact panel.
 */
export function WorkGrid({ sections = HOME_SECTIONS, onContact }: { sections?: Section[]; onContact?: () => void }) {
  // the category you had open comes back with you (read after the first paint, so the server and page agree)
  const [open, setOpenState] = useState(sections[0].label);
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem("work-tab");
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (saved && sections.some((s) => s.label === saved)) setOpenState(saved);
    } catch {
      /* nothing saved */
    }
  }, [sections]);
  const setOpen = (label: string) => {
    setOpenState(label);
    try {
      sessionStorage.setItem("work-tab", label);
    } catch {
      /* private mode */
    }
  };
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

      {/* big tiles, centred: a short row sits in the middle, not off to the left */}
      <ul className="mx-auto mt-16 flex max-w-[1500px] flex-wrap justify-center gap-x-14 gap-y-16 md:gap-y-20">
        {section.projects.map((p, i) => (
          <li key={p.href} className="flex w-full flex-col items-center sm:w-[calc(50%-1.75rem)] lg:w-[calc(33.333%-2.4rem)] lg:max-w-[440px]">
            <Tile project={p} seed={i * 37 + section.label.length * 11} />
            <p className="mt-4 text-center text-[15px] text-[#1c1b1a]">{p.title.toLowerCase()}</p>
          </li>
        ))}
      </ul>

      <footer className="mt-24 flex justify-center">
        <SocialRow />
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
