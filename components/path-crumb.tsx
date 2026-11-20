"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/**
 * The only navigation off the home page: where you are, written as a path on an old
 * computer, top left. Each part of it takes you back up to that level.
 */
export function PathCrumb() {
  const pathname = usePathname();
  const parts = pathname.split("/").filter(Boolean);
  return (
    <nav aria-label="You are here" data-keep-colour className="fixed left-4 top-4 z-[90] font-mono text-xs lowercase text-[#1c1b1a] md:left-6 md:top-5">
      <ol className="flex flex-wrap items-center">
        <li>
          <Link href="/" className="rounded-sm hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1c1b1a]">
            c:\failenn
          </Link>
        </li>
        {parts.map((p, i) => {
          const href = "/" + parts.slice(0, i + 1).join("/");
          const last = i === parts.length - 1;
          const label = decodeURIComponent(p).toLowerCase();
          return (
            <li key={href} className="flex items-center">
              <span aria-hidden className="text-[#1c1b1a]/40">\</span>
              {last ? (
                <span aria-current="page">{label}</span>
              ) : (
                <Link href={href} className="rounded-sm hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1c1b1a]">
                  {label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
