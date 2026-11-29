"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { FolderProject } from "@/components/screen-print-home";
import { WorkGrid } from "@/components/work-grid";
import { SocialRow } from "@/components/social-icons";
import { PresencePill } from "@/components/presence-pill";
import { TagIntro } from "@/components/tag-intro";
import { ContactFigure } from "@/components/contact-figure";

type Section = { label: string; href?: string; projects: FolderProject[] };

/** Same links as the social bubbles on the rest of the site. */

/**
 * One sideways scroll. The first panel is the intro (which ends with little
 * cards of the product design work); each panel after it is a section of the
 * same little cards, sliding in from the right as it comes into view. A
 * vertical wheel or trackpad scroll moves it sideways, so it's all one scroll.
 */
/** Where along the sideways scroll you were, for coming back to it. */
const SCROLL_KEY = "home-scroll";

export function HomeScroller({ cards, sections }: { cards: { product: FolderProject[] }; sections: Section[] }) {
  const ref = useRef<HTMLDivElement>(null);
  // Nothing scrolls until the intro has played out (or been skipped).
  const [done, setDone] = useState(false);
  const doneRef = useRef(false);
  useEffect(() => {
    doneRef.current = done;
    if (!done && ref.current) ref.current.scrollLeft = 0;
    // back from a project: put you where you were along the scroll
    if (done && ref.current) {
      try {
        const x = Number(sessionStorage.getItem(SCROLL_KEY) || 0);
        if (x) ref.current.scrollLeft = x;
      } catch {
        /* nothing saved */
      }
    }
  }, [done]);
  // remember how far along you are, so coming back lands you there
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const save = () => {
      if (!doneRef.current) return;
      try {
        sessionStorage.setItem(SCROLL_KEY, String(Math.round(el.scrollLeft)));
      } catch {
        /* private mode */
      }
    };
    el.addEventListener("scroll", save, { passive: true });
    return () => el.removeEventListener("scroll", save);
  }, []);
  const reduce = useReducedMotion() ?? false;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (!doneRef.current) {
        e.preventDefault();
        return;
      }
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      e.preventDefault();
      el.scrollLeft += e.deltaY;
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  return (
    <>
      <PresencePill />
      <div
        ref={ref}
        tabIndex={0}
        aria-label="Work. Scroll sideways for each section."
        className={`flex h-[100svh] w-full snap-x snap-proximity ${done ? "overflow-x-auto" : "overflow-x-hidden"} overflow-y-hidden overscroll-x-contain outline-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden`}
      >
        <div className="h-full w-screen shrink-0 snap-start">
          <TagIntro cards={cards} onDone={setDone} />
        </div>
        {/* everything else: creative tech, branding, architecture, as folders on one page */}
        <section aria-label="more work" inert={!done} className="h-full w-screen shrink-0 snap-start">
          {/* trying the grid in place of the folders: WorkFolders is still here to switch back to */}
          <WorkGrid
            sections={sections}
            onContact={() =>
              ref.current?.querySelector('[aria-label="about and contact"]')?.scrollIntoView({ behavior: "smooth", inline: "start" })
            }
          />
        </section>

        {/* the end of the scroll: a little more about her, and where to find her */}
        <section
          aria-label="about and contact"
          inert={!done}
          className="flex h-full w-screen shrink-0 snap-start items-center justify-center gap-8 px-6 pt-[40px] md:gap-16 md:px-16"
        >
          <div className="hidden shrink-0 -translate-y-14 self-center md:block">
            <ContactFigure root={ref} reduce={reduce} />
          </div>
          <div className="max-w-[34rem] lowercase text-[#1c1b1a]">
            <h2 className="font-mono text-xs text-[#1c1b1a]/60">a little more about me</h2>
            <p className="mt-5 text-xl leading-snug md:text-2xl">
              my favorite thing in the world is being outside with animals, and having deep conversations.
            </p>
            <p className="mt-4 text-xl leading-snug md:text-2xl">i love learning new ideas and pushing boundaries in any way i can.</p>
            <p className="mt-4 text-base leading-relaxed text-[#1c1b1a]/70 md:text-lg">outside of work, I like weightlifting, playing guitar, meditating, making art and being outside.</p>
            <h2 className="mt-10 font-mono text-xs text-[#1c1b1a]/60">find me</h2>
            <SocialRow className="mt-4" size="h-7 w-7" />
          </div>
        </section>
      </div>
    </>
  );
}
