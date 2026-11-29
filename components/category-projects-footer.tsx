"use client";

import { ProjectCard } from "@/components/project-card";
import { SketchAround } from "@/components/sketch-frame";
import { HOME_SECTIONS } from "@/lib/home-folders";

const CATEGORY_TO_SECTION: Record<string, string> = {
  "product-design": "product design",
  branding: "branding",
  architecture: "architecture",
};

/**
 * The end of a case study: up to four more pieces from the same part of the work, drawn
 * the same way as the home grid, each with its pen outline and its name underneath. The
 * video plays while you hover.
 */
export function CategoryProjectsFooter({ category, currentSlug }: { category: string; currentSlug: string }) {
  const here = `/${currentSlug}`;
  const section =
    HOME_SECTIONS.find((s) => s.projects.some((p) => p.href === here)) ??
    HOME_SECTIONS.find((s) => s.label === CATEGORY_TO_SECTION[category]) ??
    HOME_SECTIONS[0];
  const more = section.projects.filter((p) => p.href !== here).slice(0, 4);
  if (!more.length) return null;
  return (
    <nav aria-label={`More ${section.label}`} className="mt-24 pb-4">
      <p className="mb-8 text-center text-[15px] lowercase text-zinc-500">more {section.label}</p>
      <ul className="flex flex-wrap justify-center gap-x-10 gap-y-12">
        {more.map((p, i) => (
          <li key={p.href} className="flex w-full flex-col items-center sm:w-[calc(50%-1.25rem)] lg:w-[calc(25%-1.9rem)]">
            <SketchAround seed={i * 53 + section.label.length * 7} radius={16} wild={0.5} className="block w-full">
              <span className="block w-full">
                <ProjectCard project={p} title={p.title} radius={16} />
              </span>
            </SketchAround>
            <p className="mt-3 text-center text-[14px] lowercase text-[#1c1b1a]">{p.title}</p>
          </li>
        ))}
      </ul>
    </nav>
  );
}
