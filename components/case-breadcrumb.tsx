import Link from "next/link";
import { cn } from "@/lib/cn";

export type BreadcrumbSegment = {
  label: string;
  /** href is undefined for the current (last) segment, rendered as plain text */
  href?: string;
};

/**
 * Windows Explorer–style path breadcrumb.
 * Segments are separated by `/`.  Clickable segments show an underline on hover.
 * The last segment (current page) is muted and non-interactive.
 *
 * Usage:
 *   <CaseBreadcrumb segments={[
 *     { label: "home", href: "/" },
 *     { label: "work", href: "/#retro-computer" },
 *     { label: "product-design", href: "/product-design" },
 *     { label: "buddy" },         // current page, no href
 *   ]} />
 */
export function CaseBreadcrumb({ segments }: { segments: BreadcrumbSegment[] }) {
  // Retired: every page now has the one path at the top left (PathCrumb), so the
  // pages don't repeat it. Kept so the pages that still render it don't break.
  if (segments.length >= 0) return null;
  return (
    <nav
      aria-label="Breadcrumb"
      className="mb-5 flex min-w-0 flex-wrap items-center gap-x-[3px] gap-y-0.5 overflow-hidden"
    >
      {segments.map((seg, i) => {
        const isLast = i === segments.length - 1;
        const sep = i > 0 && (
          <span
            aria-hidden
            className="select-none font-mono text-[11px] font-light text-zinc-300"
          >
            /
          </span>
        );

        return (
          <span key={i} className="flex items-center gap-x-[3px]">
            {sep}
            {seg.href && !isLast ? (
              <Link
                href={seg.href}
                className={cn(
                  "font-mono text-[11px] font-light leading-none tracking-[0.04em]",
                  "text-zinc-400 transition-colors duration-150",
                  "underline-offset-2 hover:underline hover:text-zinc-700 active:underline active:text-zinc-700"
                )}
              >
                {seg.label}
              </Link>
            ) : (
              <span
                aria-current={isLast ? "page" : undefined}
                className="font-mono text-[11px] font-light leading-none tracking-[0.04em] text-zinc-400 underline-offset-2 hover:underline hover:text-zinc-700 transition-colors duration-150"
              >
                {seg.label}
              </span>
            )}
          </span>
        );
      })}
    </nav>
  );
}

/** Build the standard `home / work / category / slug` segment list. */
export function buildProjectBreadcrumb(
  slug: string,
  category?: string
): BreadcrumbSegment[] {
  const segments: BreadcrumbSegment[] = [
    { label: "work", href: "/#retro-computer" },
  ];
  if (category) {
    // Product design lives on the home page as a scrollable section, not a standalone route.
    const categoryHref = category === "product-design" ? "/#product-design" : `/${category}`;
    segments.push({ label: category, href: categoryHref });
  }
  segments.push({ label: slug }); // current page, no link
  return segments;
}
