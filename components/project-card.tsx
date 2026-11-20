"use client";

import Link from "next/link";
import { useRef } from "react";
import type { FolderProject } from "@/components/screen-print-home";

/**
 * A card that is just the work: no frame, no shadow, no title on it. The name
 * is still there for screen readers and as the link's label. A video sits on
 * its first frame and only plays while you hover over it or tab to it.
 */
export function ProjectCard({ project, title, radius = 3 }: { project?: FolderProject; title: string; radius?: number }) {
  const video = useRef<HTMLVideoElement>(null);
  const start = project?.start ?? 0.1;
  // Videos are cut 16:9, the same shape as the card, so they fill it exactly.
  const fit = project?.bg
    ? "object-contain"
    : project?.video || project?.fit !== "contain"
      ? "object-cover"
      : "object-contain p-[6%]";

  const play = () => {
    video.current?.play().catch(() => {});
  };
  const stop = () => {
    const v = video.current;
    if (!v) return;
    v.pause();
    v.currentTime = start;
  };

  const media = project?.video ? (
    <video
      ref={video}
      // #t=0.1 shows the video's own first frame while it waits, not a separate poster.
      src={`${project.video}#t=${start}`}
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden
      className={`absolute inset-0 h-full w-full ${fit}`}
    />
  ) : project?.cover ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={project.cover} alt="" draggable={false} className={`absolute inset-0 h-full w-full ${fit}`} />
  ) : null;

  // Stuck flat on the page like a sticky note: no shadow, no rim. Barely rounded unless asked.
  // Black and white until you hover over it (or tab to it), then it comes up in colour.
  const card =
    "relative block aspect-video w-full overflow-hidden grayscale transition-[filter] duration-300 ease-out hover:grayscale-0 focus-visible:grayscale-0";
  const round = { borderRadius: radius, background: project?.bg };

  return project?.href ? (
    <Link
      href={project.href}
      aria-label={title}
      onPointerEnter={play}
      onPointerLeave={stop}
      onFocus={play}
      onBlur={stop}
      data-keep-colour
      data-no-sketch
      style={round}
      className={`${card} outline-none focus-visible:ring-2 focus-visible:ring-[#1c1b1a] focus-visible:ring-offset-2`}
    >
      {media}
    </Link>
  ) : (
    // No page to go to yet: the work still plays while you hover over it.
    <div role="img" aria-label={title} data-keep-colour data-no-sketch style={round} onPointerEnter={play} onPointerLeave={stop} className={`${card} ${media ? "" : "bg-[#ecebe7]"}`}>
      {media}
    </div>
  );
}
