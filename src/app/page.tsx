import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { FaGithub as Github, FaLinkedin as Linkedin } from "react-icons/fa";
import {
  ACHIEVEMENTS,
  EXPERIENCE,
  MARGIN_NOTES,
  PROFILE,
  PROJECTS,
} from "@/data/portfolio";
import { QuantizationLab } from "@/components/QuantizationLab";
import {
  AnimatedCounter,
  Magnetic,
  Reveal,
  ScrambleText,
  SpotlightCard,
} from "@/components/MotionPrimitives";

const TELEMETRY_STATS = [
  { label: "CNN Latency Cut (PTQ)", value: 32, prefix: "-", suffix: "%", decimals: 0 },
  { label: "Deepfake Video Recall", value: 97.9, prefix: "", suffix: "%", decimals: 1 },
  { label: "Training Speedup (NIT-R)", value: 5, prefix: "", suffix: "x", decimals: 0 },
  { label: "B.Tech CSE CGPA", value: 9.48, prefix: "", suffix: "", decimals: 2 },
];

const STACK_ROWS = [
  ["PyTorch", "ONNX Runtime", "Post-Training Quantization", "Structured Pruning", "CUDA", "TensorFlow"],
  ["EfficientNet-B0", "Grad-CAM", "MODNet", "Conditional GANs", "OpenCV", "Computer Vision"],
  ["Stable-Baselines3", "Gymnasium", "PPO Reinforcement Learning", "SHAP", "LIME", "Scikit-learn"],
  ["FastAPI", "Flask", "Docker", "Python", "C++", "Linux / Bash", "Next.js 16", "TypeScript"],
];

export default function Home() {
  return (
    <main className="relative mx-auto max-w-5xl px-6 pb-16 pt-16 sm:pt-24">
      {/* Ambient Hero Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[380px] w-[720px] -translate-x-1/2 rounded-full bg-emerald-500/12 blur-[130px]"
      />

      {/* Hero */}
      <Reveal>
        <section className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-300 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <ScrambleText text={PROFILE.status} />
          </div>

          <h1 className="mt-6 bg-gradient-to-r from-white via-emerald-200 to-white bg-clip-text text-4xl font-semibold tracking-tight text-transparent animate-shimmer-text sm:text-6xl">
            {PROFILE.name}
          </h1>

          <p className="mt-5 text-lg leading-relaxed text-zinc-300 sm:text-xl">
            {PROFILE.headline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3 font-mono text-xs">
            <Magnetic>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-400 px-4 py-2.5 font-medium text-[#0B0D10] shadow-[0_0_24px_-4px_rgba(52,211,153,0.65)] transition hover:bg-emerald-300"
              >
                <Mail className="h-3.5 w-3.5" />
                Say Hello
              </Link>
            </Magnetic>
            <Magnetic>
              <Link
                href="/systems"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-zinc-200 backdrop-blur-sm transition hover:border-emerald-400/50 hover:bg-white/10"
              >
                Explore Systems
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Magnetic>
            <Magnetic>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-zinc-200 backdrop-blur-sm transition hover:border-emerald-400/50 hover:bg-white/10"
              >
                <Github className="h-3.5 w-3.5" />
                GitHub
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-zinc-200 backdrop-blur-sm transition hover:border-emerald-400/50 hover:bg-white/10"
              >
                <Linkedin className="h-3.5 w-3.5" />
                LinkedIn
              </a>
            </Magnetic>
          </div>
        </section>
      </Reveal>
      
      {/* Live Telemetry Counter Strip */}
      <Reveal delay={0.1}>
        <section className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {TELEMETRY_STATS.map((stat) => (
            <SpotlightCard key={stat.label} className="p-4">
              <div className="font-mono text-2xl font-semibold text-white sm:text-3xl">
                <AnimatedCounter
                  value={stat.value}
                  decimals={stat.decimals}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                />
              </div>
              <div className="mt-1 font-mono text-[11px] text-zinc-400">
                {stat.label}
              </div>
            </SpotlightCard>
          ))}
        </section>
      </Reveal>

      {/* 4-Row Alternating Tech Marquee */}
      <Reveal delay={0.15}>
        <div className="relative mt-10 space-y-2.5 overflow-hidden border-y border-white/10 py-5 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          {STACK_ROWS.map((row, rowIdx) => (
            <div
              key={rowIdx}
              className={
                rowIdx % 2 === 0
                  ? "animate-marquee gap-2.5"
                  : "animate-marquee-reverse gap-2.5"
              }
            >
              {[...row, ...row, ...row, ...row].map((item, i) => (
                <span
                  key={`${item}-${i}`}
                  className="mx-1 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1 font-mono text-xs text-zinc-300 transition hover:border-emerald-400/40 hover:text-emerald-200"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/70" />
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </Reveal>

      {/* 01 // Philosophy */}
      <Reveal delay={0.05}>
        <section id="philosophy" className="mt-20 pt-4">
          <div className="font-mono text-xs uppercase tracking-widest text-emerald-400">
            01 // The Philosophy
          </div>
          <div className="mt-4 grid gap-6 md:grid-cols-12">
            <h2 className="text-2xl font-medium tracking-tight text-white md:col-span-5">
              Constraints reveal whether a model actually works.
            </h2>
            <p className="text-base leading-relaxed text-zinc-400 md:col-span-7">
              {PROFILE.philosophy}
            </p>
          </div>
        </section>
      </Reveal>

      {/* 02 // Interactive Model Optimization Lab */}
      <Reveal delay={0.05}>
        <section id="lab" className="mt-24 border-t border-white/10 pt-12">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-emerald-400">
                02 // Interactive Workbench
              </div>
              <h2 className="mt-2 text-2xl font-medium tracking-tight text-white">
                Model Quantization &amp; Pruning Sandbox
              </h2>
            </div>
            <span className="font-mono text-xs text-zinc-500">
              Client-side simulation // Inspired by VVDN ONNX pipeline
            </span>
          </div>

          <QuantizationLab />
        </section>
      </Reveal>

      {/* 03 // Selected Systems */}
      <section id="systems" className="mt-24 border-t border-white/10 pt-12">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-emerald-400">
                03 // Selected Systems
              </div>
              <h2 className="mt-2 text-2xl font-medium tracking-tight text-white">
                Production Pipelines &amp; Research Prototypes
              </h2>
            </div>
            <Link
              href="/systems"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-300 hover:underline"
            >
              View all systems
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {PROJECTS.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 0.06}>
              <SpotlightCard className="h-full p-6">
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between font-mono text-xs">
                      <span className="text-zinc-500">SYSTEM {project.index}</span>
                      <span className="rounded border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] text-emerald-300">
                        {project.status}
                      </span>
                    </div>

                    <h3 className="mt-3 text-xl font-semibold text-white">
                      {project.title}
                    </h3>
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
                        Code
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 04 // Experience & Education */}
      <section id="experience" className="mt-24 border-t border-white/10 pt-12">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-emerald-400">
                04 // Track Record
              </div>
              <h2 className="mt-2 text-2xl font-medium tracking-tight text-white">
                Internships, Publications &amp; Education
              </h2>
            </div>
            <Link
              href="/evolution"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-300 hover:underline"
            >
              Full timeline
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-8 space-y-6">
          {EXPERIENCE.map((exp, idx) => (
            <Reveal key={exp.org} delay={idx * 0.06}>
              <SpotlightCard className="p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-medium text-white">{exp.role}</h3>
                    <div className="font-mono text-xs text-emerald-300">
                      {exp.org} · {exp.location}
                    </div>
                  </div>
                  <span className="font-mono text-xs text-zinc-500">{exp.period}</span>
                </div>
                <ul className="mt-4 space-y-2 text-sm text-zinc-300">
                  {exp.highlights.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-emerald-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <Reveal delay={0.05}>
            <SpotlightCard className="h-full p-6">
              <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                Education
              </div>
              <h3 className="mt-2 text-base font-medium text-white">
                {PROFILE.education.school}
              </h3>
              <p className="mt-1 text-sm text-zinc-400">{PROFILE.education.degree}</p>
              <div className="mt-4 flex items-center justify-between font-mono text-xs">
                <span className="text-zinc-500">{PROFILE.education.period}</span>
                <span className="rounded border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 text-emerald-300">
                  CGPA {PROFILE.education.cgpa}
                </span>
              </div>
            </SpotlightCard>
          </Reveal>

          <Reveal delay={0.1}>
            <SpotlightCard className="h-full p-6">
              <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                Publications &amp; Milestones
              </div>
              <div className="mt-3 space-y-3">
                {ACHIEVEMENTS.map((ach) => (
                  <div key={ach.title}>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] text-amber-300">[{ach.tag}]</span>
                      <span className="text-sm font-medium text-zinc-200">{ach.title}</span>
                    </div>
                    <p className="mt-0.5 text-xs text-zinc-400">{ach.detail}</p>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </section>

      {/* 05 // Margin Notes */}
      <Reveal>
        <section id="notes" className="mt-24 border-t border-white/10 pt-12">
          <div className="font-mono text-xs uppercase tracking-widest text-emerald-400">
            05 // Margin Notes
          </div>
          <div className="mt-4 grid gap-6 md:grid-cols-12">
            <div className="md:col-span-5">
              <h2 className="text-2xl font-medium tracking-tight text-white">
                Beyond the Resume
              </h2>
              <p className="mt-2 text-sm text-zinc-400">
                Things that keep my brain sharp when I&apos;m not profiling latency graphs.
              </p>
            </div>
            <ul className="space-y-3 font-mono text-xs text-zinc-300 md:col-span-7">
              {MARGIN_NOTES.map((note) => (
                <li
                  key={note}
                  className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.02] px-4 py-3 transition hover:border-emerald-500/30 hover:bg-white/[0.04]"
                >
                  <span className="text-emerald-400">→</span>
                  {note}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </Reveal>
    </main>
  );
}