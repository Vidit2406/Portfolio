import Link from "next/link";
import { ArrowUpRight, Mail, Terminal } from "lucide-react";
import { FaGithub as Github, FaLinkedin as Linkedin } from "react-icons/fa";
import { PROFILE } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-white/10 bg-[#090B0E]">
      <div className="mx-auto max-w-5xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-2 font-mono text-sm font-medium text-white">
              <Terminal className="h-4 w-4 text-emerald-400" />
              {PROFILE.name}
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-zinc-400">
              Machine Learning Engineer focused on edge-optimized vision pipelines,
              quantized inference, and auditable AI systems.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              {PROFILE.status}
            </div>
          </div>

          {/* Pages */}
          <div className="md:col-span-3">
            <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
              Pages
            </div>
            <ul className="mt-3 space-y-2 font-mono text-xs text-zinc-400">
              <li><Link href="/" className="hover:text-emerald-300">Overview</Link></li>
              <li><Link href="/systems" className="hover:text-emerald-300">Systems</Link></li>
              <li><Link href="/evolution" className="hover:text-emerald-300">Evolution</Link></li>
              <li><Link href="/writing" className="hover:text-emerald-300">Field Notes</Link></li>
              <li><Link href="/resume" className="hover:text-emerald-300">Resume</Link></li>
            </ul>
          </div>

          {/* Connect */}
          <div className="md:col-span-4">
            <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
              Connect
            </div>
            <p className="mt-3 text-sm text-zinc-300">
              Building something in edge AI, ML systems, or quant research?
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5 font-mono text-xs">
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-400 px-3.5 py-2 font-medium text-[#0B0D10] transition hover:bg-emerald-300"
              >
                <Mail className="h-3.5 w-3.5" />
                Say Hello
              </Link>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-zinc-300 hover:border-white/25 hover:text-white"
              >
                <Github className="h-3.5 w-3.5" />
                GitHub
                <ArrowUpRight className="h-3 w-3 opacity-60" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-zinc-300 hover:border-white/25 hover:text-white"
              >
                <Linkedin className="h-3.5 w-3.5" />
                LinkedIn
                <ArrowUpRight className="h-3 w-3 opacity-60" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-2 border-t border-white/10 pt-6 font-mono text-[11px] text-zinc-500 sm:flex-row sm:items-center">
          <span>© 2026 {PROFILE.name}. All rights reserved. </span>
          <span>Next.js 16 · React 19 · TypeScript · Tailwind v4 · Motion</span>
        </div>
      </div>
    </footer>
  );
}