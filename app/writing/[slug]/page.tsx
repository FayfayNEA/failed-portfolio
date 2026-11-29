import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WRITING, writingBySlug } from "@/lib/writing";

export function generateStaticParams() {
  return WRITING.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const w = writingBySlug((await params).slug);
  return { title: w ? `${w.title} · Failenn Aselta` : "Failenn Aselta" };
}

/** A piece of writing: one quiet column, each poem with room to breathe. */
export default async function WritingPage({ params }: { params: Promise<{ slug: string }> }) {
  const w = writingBySlug((await params).slug);
  if (!w) notFound();
  return (
    <main className="mx-auto w-full max-w-[38rem] px-6 pb-40 pt-10 text-[#1c1b1a]">
      <h1 className="text-[2rem] font-medium leading-tight tracking-[-0.02em] lowercase">{w.title}</h1>
      {w.subtitle && <p className="mt-2 text-[15px] lowercase text-zinc-500">{w.subtitle}</p>}
      <div className="mt-20 flex flex-col gap-24">
        {w.poems.map((p) => (
          <section key={p.title || w.slug} aria-label={p.title || w.title}>
            {p.title && <h2 className="text-[15px] lowercase text-zinc-500">{p.title}</h2>}
            <div className="mt-5 text-[17px] leading-[1.8]">
              {p.lines.map((line, i) => (line ? <p key={i}>{line}</p> : <br key={i} />))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
