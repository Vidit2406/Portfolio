import { Award, Briefcase, Cpu, GraduationCap } from "lucide-react";
import { ACHIEVEMENTS, EXPERIENCE, PROFILE } from "@/data/portfolio";
import { Reveal, SpotlightCard } from "@/components/MotionPrimitives";

const SKILL_GROUPS = [
  {
    category: "Languages & Core",
    items: ["Python", "SQL", "C", "Linux / Bash", "Git", "DSA"],
  },
  {
    category: "ML & Deep Learning",
    items: [
      "PyTorch",
      "TensorFlow",
      "ONNX Runtime",
      "Stable-Baselines3",
      "Gymnasium",
      "OpenCV",
      "Scikit-learn",
    ],
  },
  {
    category: "Deployment & Optimization",
    items: [
      "Post-Training Quantization (PTQ)",
      "Structured Pruning",
      "CUDA Acceleration",
      "FastAPI",
      "Flask",
      "Docker",
      "REST APIs",
    ],
  },
  {
    category: "Data & Competencies",
    items: [
      "NumPy",
      "Pandas",
      "MySQL",
      "MongoDB",
      "Computer Vision",
      "PPO Reinforcement Learning",
      "cGAN",
      "Grad-CAM",
    ],
  },
];

export default function EvolutionPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 pb-20 pt-14 sm:pt-20">
      <Reveal>
        <div className="font-mono text-xs uppercase tracking-widest text-emerald-400">
          Evolution // Track Record
        </div>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
          Experience &amp; Capabilities
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-400">
          From research labs and edge-AI optimization pipelines to national
          conferences and competitive athletics.
        </p>
      </Reveal>

      {/* Vertical Timeline */}
      <section className="mt-14">
        <div className="mb-6 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-400">
          <Briefcase className="h-4 w-4 text-emerald-400" />
          Engineering Timeline
        </div>

        <div className="relative space-y-8 border-l border-white/10 pl-6 sm:pl-8">
          {EXPERIENCE.map((exp, idx) => (
            <Reveal key={exp.org} delay={idx * 0.08}>
              <div className="relative">
                <span className="absolute -left-[31px] top-6 h-3 w-3 rounded-full border-2 border-emerald-400 bg-[#0B0D10] sm:-left-[39px]" />
                <SpotlightCard className="p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h2 className="text-lg font-semibold text-white">
                        {exp.role}
                      </h2>
                      <div className="font-mono text-xs text-emerald-300">
                        {exp.org} · {exp.location}
                      </div>
                    </div>
                    <span className="rounded border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-zinc-400">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="mt-4 space-y-2.5 text-sm text-zinc-300">
                    {exp.highlights.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-emerald-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </div>
            </Reveal>
          ))}

          {/* Education Node */}
          <Reveal delay={0.16}>
            <div className="relative">
              <span className="absolute -left-[31px] top-6 h-3 w-3 rounded-full border-2 border-amber-400 bg-[#0B0D10] sm:-left-[39px]" />
              <SpotlightCard className="p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2 font-mono text-[11px] text-amber-300">
                      <GraduationCap className="h-3.5 w-3.5" />
                      EDUCATION
                    </div>
                    <h2 className="mt-1 text-lg font-semibold text-white">
                      {PROFILE.education.school}
                    </h2>
                    <p className="text-sm text-zinc-400">
                      {PROFILE.education.degree}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-1.5 font-mono text-xs">
                    <span className="text-zinc-500">{PROFILE.education.period}</span>
                    <span className="rounded border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 text-emerald-300">
                      CGPA {PROFILE.education.cgpa}
                    </span>
                  </div>
                </div>
              </SpotlightCard>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Technical Stack Matrix */}
      <section className="mt-20 border-t border-white/10 pt-12">
        <Reveal>
          <div className="mb-6 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-400">
            <Cpu className="h-4 w-4 text-emerald-400" />
            Technical Stack
          </div>
        </Reveal>
        <div className="grid gap-5 md:grid-cols-2">
          {SKILL_GROUPS.map((group, idx) => (
            <Reveal key={group.category} delay={idx * 0.05}>
              <SpotlightCard className="h-full p-5">
                <h3 className="font-mono text-xs uppercase tracking-wider text-emerald-300">
                  {group.category}
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-zinc-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Milestones */}
      <section className="mt-20 border-t border-white/10 pt-12">
        <Reveal>
          <div className="mb-6 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-400">
            <Award className="h-4 w-4 text-amber-400" />
            Publications &amp; Recognition
          </div>
        </Reveal>
        <div className="grid gap-5 md:grid-cols-3">
          {ACHIEVEMENTS.map((ach, idx) => (
            <Reveal key={ach.title} delay={idx * 0.06}>
              <SpotlightCard className="h-full p-5">
                <span className="rounded border border-amber-400/25 bg-amber-400/10 px-2 py-0.5 font-mono text-[10px] text-amber-300">
                  {ach.tag}
                </span>
                <h3 className="mt-3 text-sm font-semibold text-white">
                  {ach.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                  {ach.detail}
                </p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}