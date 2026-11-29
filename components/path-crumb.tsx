"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { HOME_SECTIONS } from "@/lib/home-folders";
import { SocialRow } from "@/components/social-icons";

/** Which folder a project sits in on the home page, by its link. */
function folderOf(href: string) {
  return HOME_SECTIONS.find((s) => s.projects.some((p) => p.href === href));
}

/** Going home to a category: open it in the grid and land on the grid, past the intro. */
function openFolder(label: string) {
  try {
    sessionStorage.setItem("work-tab", label);
    sessionStorage.setItem("home-scroll", String(window.innerWidth));
  } catch {
    /* private mode */
  }
}

const LINK = "rounded-sm hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1c1b1a]";

/**
 * The only navigation off the home page: where you are, written as a path on an old
 * computer, tucked in the top left corner. It sits at the top of the page and scrolls away
 * with it, so it never floats over the text. A project page shows the folder it lives in, and each part of the
 * path takes you back up to that level.
 */
export function PathCrumb() {
  const pathname = usePathname();
  const parts = pathname.split("/").filter(Boolean);
  const folder = folderOf(pathname);
  const crumbs: { label: string; href?: string; folder?: string }[] = [];
  if (folder && !parts.includes(folder.href?.replace("/", "") ?? "")) {
    // the folder takes you home to that category in the grid, not to an old page
    crumbs.push({ label: folder.label, href: "/", folder: folder.label });
  }
  parts.forEach((p, i) => {
    const href = "/" + parts.slice(0, i + 1).join("/");
    crumbs.push({ label: decodeURIComponent(p).toLowerCase(), href: i === parts.length - 1 ? undefined : href });
  });
  return (
    <>
    {/* where to find me, in the top right corner */}
    <div className="absolute right-4 top-4 z-[90] md:right-6 md:top-5">
      <SocialRow size="h-[20px] w-[20px]" />
    </div>
    <nav
      aria-label="You are here"
      data-keep-colour
      className="absolute left-4 top-4 z-[90] flex items-center font-mono text-[15px] lowercase text-[#1c1b1a] md:left-6 md:top-5"
    >
      <ol className="flex flex-wrap items-center">
        <li>
          <Link href="/" className={LINK}>
            {"c:\\failenn"}
          </Link>
        </li>
        {crumbs.map((c) => (
          <li key={c.label} className="flex items-center">
            <span aria-hidden className="text-[#1c1b1a]/40">{"\\"}</span>
            {c.href ? (
              <Link href={c.href} className={LINK} onClick={() => c.folder && openFolder(c.folder)}>
                {c.label}
              </Link>
            ) : (
              <span aria-current="page">{c.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
    </>
  );
}
