import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ARTICLES } from "@/data/articles";
import { Reveal } from "@/components/MotionPrimitives";

export function generateStaticParams() {
  return ARTICLES.map((article) => ({ slug: article.slug }));
}

async function ArticleContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  return (
    <>
      <Reveal>
        <div className="mt-8 flex flex-wrap items-center gap-2.5 font-mono text-xs">
          <span className="rounded border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 text-emerald-300">
            {article.tag}
          </span>
          <span className="text-zinc-500">{article.date}</span>
          <span className="text-zinc-600">·</span>
          <span className="text-zinc-500">{article.readTime}</span>
        </div>

        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          {article.title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-zinc-400">
          {article.summary}
        </p>
      </Reveal>

      <article className="mt-12 space-y-10 border-t border-white/10 pt-10">
        {article.sections.map((section, idx) => (
          <Reveal key={section.heading} delay={idx * 0.05}>
            <section>
              <h2 className="text-xl font-semibold text-white">
                {section.heading}
              </h2>
              <div className="mt-3 space-y-4 text-base leading-relaxed text-zinc-300">
                {section.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              {section.code && (
                <pre className="mt-5 overflow-x-auto rounded-xl border border-white/10 bg-[#0D1117] p-4 font-mono text-xs leading-relaxed text-emerald-200">
                  <code>{section.code}</code>
                </pre>
              )}
            </section>
          </Reveal>
        ))}
      </article>
    </>
  );
}

export default function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <main className="mx-auto max-w-3xl px-6 pb-24 pt-14 sm:pt-20">
      <Link
        href="/writing"
        className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400 transition hover:text-emerald-300"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Field Notes
      </Link>

      <Suspense
        fallback={
          <div className="mt-10 animate-pulse space-y-4">
            <div className="h-4 w-32 rounded bg-white/10" />
            <div className="h-10 w-3/4 rounded bg-white/10" />
            <div className="h-4 w-full rounded bg-white/5" />
          </div>
        }
      >
        <ArticleContent params={params} />
      </Suspense>
    </main>
  );
}