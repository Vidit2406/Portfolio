"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Layers } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import { Reveal, SpotlightCard } from "@/components/MotionPrimitives";

type Category = "ALL" | "EDGE AI" | "RL & QUANT" | "INTERPRETABILITY";

const PROJECT_CATEGORIES: Record<string, Category> = {
  satyascan: "EDGE AI",
  rltradex: "RL & QUANT",
  "ai-storm": "INTERPRETABILITY",
  "cot-probe": "INTERPRETABILITY",
};

const FILTERS: Category[] = ["ALL", "EDGE AI", "RL & QUANT", "INTERPRETABILITY"];

export default function SystemsPage() {
  const [activeFilter, setActiveFilter] = useState<Category>("ALL");

  const filteredProjects =
    activeFilter === "ALL"
      ? PROJECTS
      : PROJECTS.filter((p) => PROJECT_CATEGORIES[p.id] === activeFilter);

  return (
    <main className="mx-auto max-w-5xl px-6 pb-20 pt-14 sm:pt-20">
      <Reveal>
        <div className="font-mono text-xs uppercase tracking-widest text-emerald-400">
          Workbench // Systems Index
        </div>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
          Selected Systems
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-400">
          End-to-end ML pipelines, quantized vision models, quantitative RL agents,
          and mechanistic interpretability prototypes.
        </p>

        {/* Category Filter Pills */}
        <div className="mt-8 flex flex-wrap gap-2">
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`relative rounded-lg border px-3.5 py-2 font-mono text-xs transition cursor-pointer ${
                  isActive
                    ? "border-emerald-400/60 bg-emerald-500/15 text-emerald-300"
                    : "border-white/10 bg-white/[0.02] text-zinc-400 hover:border-white/25 hover:text-white"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>
      </Reveal>

      {/* Filterable Grid */}
      <motion.div layout className="mt-10 grid gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
            >
              <SpotlightCard className="h-full p-6">
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between font-mono text-xs">
                      <span className="flex items-center gap-1.5 text-zinc-500">
                        <Layers className="h-3.5 w-3.5 text-emerald-400" />
                        SYSTEM {project.index} · {PROJECT_CATEGORIES[project.id]}
                      </span>
                      <span className="rounded border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] text-emerald-300">
                        {project.status}
                      </span>
                    </div>

                    <h2 className="mt-3 text-xl font-semibold text-white">
                      {project.title}
                    </h2>
                    <p className="mt-1 font-mono text-xs text-zinc-400">
                      {project.tagline}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                      {project.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.metrics.map((metric) => (
                        <span
                          key={metric}
                          className="rounded-md border border-emerald-500/20 bg-emerald-500/10 px-2 py-1 font-mono text-[11px] text-emerald-300"
                        >
                          {metric}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                    <div className="flex flex-wrap gap-1.5 font-mono text-[11px] text-zinc-500">
                      {project.stack.join(" · ")}
                    </div>
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex shrink-0 items-center gap-1 font-mono text-xs text-zinc-300 transition hover:text-emerald-300"
                      >
                        Source
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </main>
  );
}