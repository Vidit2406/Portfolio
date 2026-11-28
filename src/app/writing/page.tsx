import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { ARTICLES } from "@/data/articles";
import { Reveal, SpotlightCard } from "@/components/MotionPrimitives";

export default function WritingPage() {
  return (
    <main className="mx-auto max-w-4xl px-6 pb-20 pt-14 sm:pt-20">
      <Reveal>
        <div className="font-mono text-xs uppercase tracking-widest text-emerald-400">
          Field Notes // Technical Writing
        </div>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
          Engineering Notes
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-400">
          Teardowns on edge model optimization, explainable vision pipelines,
          reinforcement learning under market friction, and things that broke
          before they worked.
        </p>
      </Reveal>

      <div className="mt-12 space-y-5">
        {ARTICLES.map((article, idx) => (
          <Reveal key={article.slug} delay={idx * 0.06}>
            <Link href={`/writing/${article.slug}`} className="block">
              <SpotlightCard className="p-6 transition hover:-translate-y-0.5">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                  <div className="flex items-center gap-2.5">
                    <span className="rounded border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 text-emerald-300">
                      {article.tag}
                    </span>
                    <span className="text-zinc-500">{article.date}</span>
                    <span className="text-zinc-600">·</span>
                    <span className="text-zinc-500">{article.readTime}</span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-emerald-300">
                    Read piece
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>

                <h2 className="mt-3 text-xl font-semibold text-white group-hover:text-emerald-200 transition-colors">
                  {article.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {article.summary}
                </p>
              </SpotlightCard>
            </Link>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.2}>
        <div className="mt-12 flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.02] px-5 py-4 font-mono text-xs text-zinc-400">
          <BookOpen className="h-4 w-4 shrink-0 text-emerald-400" />
          <span>
            More deep-dives in progress — including mechanistic CoT deception probing notes.
          </span>
        </div>
      </Reveal>
    </main>
  );
}