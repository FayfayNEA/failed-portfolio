/**
 * Where to find me, as small hand-drawn marks instead of words: each one is the
 * simplest version of the thing it stands for, drawn in one pen weight.
 */
const STROKE = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const MARKS: Record<string, React.ReactNode> = {
  // an envelope: a box and the flap
  email: (
    <>
      <path {...STROKE} d="M3.2 6.4C8 6 16 6.1 20.8 6.5C21 10 21 14 20.6 17.6C15.8 18 8.2 17.9 3.4 17.5C3 14 3 10 3.2 6.4Z" />
      <path {...STROKE} d="M3.6 7C7 9.6 9.6 11.6 12 13C14.6 11.4 17.2 9.4 20.4 7.1" />
    </>
  ),
  // linkedin: the dot, the bar and the arch of "in"
  linkedin: (
    <>
      <circle cx="6" cy="6.2" r="1.1" fill="currentColor" />
      <path {...STROKE} d="M6 9.6C6.1 12.6 6 15.8 6.1 18.6" />
      <path {...STROKE} d="M10.4 18.6C10.4 15.4 10.3 12.4 10.5 9.6M10.5 12.8C11.4 10.6 13.4 9.6 15.2 10.1C17.4 10.6 17.7 12.6 17.7 14.6L17.8 18.5" />
    </>
  ),
  // github: a round head with two ears
  github: (
    <>
      <path {...STROKE} d="M6.4 9.2C5.9 7.4 6 5.8 6.6 4.6C8 4.8 9.2 5.6 10 6.4C11.3 6.1 12.8 6.1 14.1 6.4C14.9 5.6 16.1 4.8 17.5 4.6C18.1 5.8 18.2 7.4 17.6 9.2C18.6 10.4 19 11.8 18.9 13.4C18.6 17.4 15.6 19.4 12 19.4C8.4 19.4 5.4 17.4 5.1 13.4C5 11.8 5.4 10.4 6.4 9.2Z" />
      <path {...STROKE} d="M9.6 13.6L9.7 14.2M14.3 13.6L14.4 14.2" />
    </>
  ),
  // x: two quick strokes
  x: <path {...STROKE} d="M5.6 5.4C9.6 10.6 14.2 15.6 18.6 18.8M18.4 5.2C14.6 9.2 9.6 14.4 5.4 18.6" />,
  // resume: a page with its corner folded and a few lines
  resume: (
    <>
      <path {...STROKE} d="M6 3.6C9 3.4 12.4 3.5 14.6 3.6L18.4 7.6C18.6 11.6 18.5 16.4 18.3 20.4C14.4 20.6 9.8 20.5 6 20.3C5.8 14.8 5.8 9.2 6 3.6Z" />
      <path {...STROKE} d="M14.4 3.8C14.3 5.2 14.4 6.6 14.5 7.8C15.8 7.9 17 7.8 18.2 7.7" />
      <path {...STROKE} d="M8.8 11.4C11 11.2 13.4 11.3 15.6 11.4M8.8 14.4C11 14.2 13.4 14.3 15.6 14.4M8.8 17.2C10.4 17.1 11.8 17.1 13 17.2" />
    </>
  ),
};

export function SocialIcon({ label, className = "h-6 w-6" }: { label: string; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className}>
      {MARKS[label]}
    </svg>
  );
}

export const SOCIAL_LINKS = [
  { label: "email", href: "mailto:failennaselta@gmail.com" },
  { label: "linkedin", href: "https://www.linkedin.com/in/fa%C3%ADlenn-aselta/" },
  { label: "github", href: "https://github.com/FayfayNEA" },
  { label: "x", href: "https://x.com/failennaselta" },
  { label: "resume", href: "/failenn-resume.pdf" },
];

/** The row of marks, each a link with its name for screen readers and on hover. */
export function SocialRow({ className = "", size = "h-6 w-6" }: { className?: string; size?: string }) {
  return (
    <ul className={`flex flex-wrap items-center gap-5 ${className}`}>
      {SOCIAL_LINKS.map((s) => (
        <li key={s.href}>
          <a
            href={s.href}
            aria-label={s.label}
            title={s.label}
            target={s.href.startsWith("mailto") ? undefined : "_blank"}
            rel={s.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
            className="block rounded-md text-zinc-500 transition-colors hover:text-[#1c1b1a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1c1b1a]"
          >
            <SocialIcon label={s.label} className={size} />
          </a>
        </li>
      ))}
    </ul>
  );
}
