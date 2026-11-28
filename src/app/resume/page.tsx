import { Download, Mail } from "lucide-react";
import { FaGithub as Github, FaLinkedin as Linkedin } from "react-icons/fa";
import { ACHIEVEMENTS, EXPERIENCE, PROFILE, PROJECTS } from "@/data/portfolio";
import { Reveal } from "@/components/MotionPrimitives";

export default function ResumePage() {
  return (
    <main className="mx-auto max-w-4xl px-6 pb-20 pt-14 sm:pt-20">
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-8">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-emerald-400">
              Curriculum Vitae
            </div>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              {PROFILE.name}
            </h1>
            <div className="mt-3 flex flex-wrap items-center gap-4 font-mono text-xs text-zinc-400">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 hover:text-emerald-300"
              >
                <Mail className="h-3.5 w-3.5" />
                {PROFILE.email}
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-emerald-300"
              >
                <Github className="h-3.5 w-3.5" />
                github.com/Vidit2406
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-emerald-300"
              >
                <Linkedin className="h-3.5 w-3.5" />
                LinkedIn
              </a>
            </div>
          </div>

          <a
            href="/Vidit_Mishra_ML_Engineer_CV.pdf"
            download
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-400 px-4 py-2.5 font-mono text-xs font-medium text-[#0B0D10] transition hover:bg-emerald-300"
          >
            <Download className="h-3.5 w-3.5" />
            Download PDF
          </a>
        </div>
      </Reveal>

      {/* Experience */}
      <Reveal delay={0.05}>
        <section className="mt-10">
          <h2 className="font-mono text-xs uppercase tracking-widest text-emerald-400">
            Experience
          </h2>
          <div className="mt-5 space-y-6">
            {EXPERIENCE.map((exp) => (
              <div
                key={exp.org}
                className="rounded-xl border border-white/10 bg-[#11151C]/60 p-5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-base font-semibold text-white">
                    {exp.role} — <span className="text-emerald-300">{exp.org}</span>
                  </h3>
                  <span className="font-mono text-xs text-zinc-500">
                    {exp.period} · {exp.location}
                  </span>
                </div>
                <ul className="mt-3 space-y-1.5 text-sm text-zinc-300">
                  {exp.highlights.map((h) => (
                    <li key={h} className="flex gap-2">
                      <span className="text-emerald-400">•</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Projects */}
      <Reveal delay={0.1}>
        <section className="mt-12">
          <h2 className="font-mono text-xs uppercase tracking-widest text-emerald-400">
            Key Projects
          </h2>
          <div className="mt-5 space-y-4">
            {PROJECTS.slice(0, 2).map((project) => (
              <div
                key={project.id}
                className="rounded-xl border border-white/10 bg-[#11151C]/60 p-5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-base font-semibold text-white">
                    {project.title}
                  </h3>
                  <span className="font-mono text-[11px] text-zinc-500">
                    {project.stack.join(" · ")}
                  </span>
                </div>
                <p className="mt-2 text-sm text-zinc-300">{project.description}</p>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Education & Achievements */}
      <Reveal delay={0.15}>
        <section className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-[#11151C]/60 p-5">
            <h2 className="font-mono text-xs uppercase tracking-widest text-emerald-400">
              Education
            </h2>
            <h3 className="mt-3 text-base font-semibold text-white">
              {PROFILE.education.school}
            </h3>
            <p className="mt-1 text-sm text-zinc-400">{PROFILE.education.degree}</p>
            <div className="mt-3 flex items-center justify-between font-mono text-xs">
              <span className="text-zinc-500">{PROFILE.education.period}</span>
              <span className="text-emerald-300">CGPA {PROFILE.education.cgpa}</span>
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#11151C]/60 p-5">
            <h2 className="font-mono text-xs uppercase tracking-widest text-emerald-400">
              Publications &amp; Achievements
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm text-zinc-300">
              {ACHIEVEMENTS.map((a) => (
                <li key={a.title}>
                  <span className="font-medium text-white">{a.title}</span> —{" "}
                  <span className="text-xs text-zinc-400">{a.detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </Reveal>
    </main>
  );
}