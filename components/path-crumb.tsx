"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { HOME_SECTIONS } from "@/lib/home-folders";

/** Which folder a project sits in on the home page, by its link. */
function folderOf(href: string) {
  return HOME_SECTIONS.find((s) => s.projects.some((p) => p.href === href));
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
  const crumbs: { label: string; href?: string }[] = [];
  if (folder && !parts.includes(folder.href?.replace("/", "") ?? "")) {
    crumbs.push({ label: folder.label, href: folder.href });
  }
  parts.forEach((p, i) => {
    const href = "/" + parts.slice(0, i + 1).join("/");
    crumbs.push({ label: decodeURIComponent(p).toLowerCase(), href: i === parts.length - 1 ? undefined : href });
  });
  return (
    <nav
      aria-label="You are here"
      data-keep-colour
      className="absolute left-4 top-4 z-[90] font-mono text-[15px] lowercase text-[#1c1b1a] md:left-6 md:top-5"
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
              <Link href={c.href} className={LINK}>
                {c.label}
              </Link>
            ) : (
              <span aria-current="page">{c.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
