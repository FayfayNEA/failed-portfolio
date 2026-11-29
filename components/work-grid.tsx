"use client";

import { useEffect, useState } from "react";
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
    </div>
  );
}

/** One piece of work with the hand-drawn line round it. */
function Tile({ project, seed }: { project: Section["projects"][number]; seed: number }) {
  // A photo that shows whole (architecture) gets a tile its own shape, fitted inside the
  // same box as the others, so a wide one like Mindful Path is narrower, not letterboxed.
  if (project.bg && !project.video && project.cover) return <FitTile project={project} seed={seed} />;
  return (
    <SketchAround seed={seed} radius={18} wild={0.5} className="block w-full">
      <span className="block w-full">
        <ProjectCard project={project} title={project.title} radius={18} nameOnHover={false} />
      </span>
    </SketchAround>
  );
}

function FitTile({ project, seed }: { project: Section["projects"][number]; seed: number }) {
  return (
    <div className="flex aspect-video w-full items-center justify-center [container-type:inline-size]">
      <SketchAround seed={seed} radius={14} wild={0.5} className="max-h-full max-w-full">
        <a
          href={project.href}
          aria-label={project.title}
          className="block overflow-hidden rounded-[14px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1c1b1a] focus-visible:ring-offset-2"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.cover}
            alt=""
            draggable={false}
            className="block h-auto max-h-[calc(100cqw*9/16)] w-auto max-w-[100cqw] object-contain"
          />
        </a>
      </SketchAround>
    </div>
  );
}
