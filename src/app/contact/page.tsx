"use client";

import { FormEvent, useState } from "react";
import { Check, Copy, Mail, Send } from "lucide-react";
import { FaGithub as Github, FaLinkedin as Linkedin } from "react-icons/fa";
import { PROFILE } from "@/data/portfolio";
import { Reveal, SpotlightCard } from "@/components/MotionPrimitives";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);

  const copyEmail = async () => {
    await navigator.clipboard.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name || "Visitor"}`);
    const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <main className="mx-auto max-w-4xl px-6 pb-20 pt-14 sm:pt-20">
      <Reveal>
        <div className="font-mono text-xs uppercase tracking-widest text-emerald-400">
          Connect // Say Hello
        </div>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
          Start a Conversation
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-400">
          Open to ML Engineering, Edge AI, and research collaborations. Drop a
          message below or reach out directly.
        </p>
      </Reveal>

      <div className="mt-10 grid gap-6 md:grid-cols-12">
        {/* Direct Channels */}
        <Reveal delay={0.05} className="md:col-span-5">
          <SpotlightCard className="h-full p-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Replies within 24 hours
            </div>

            <div className="mt-6 space-y-3 font-mono text-xs">
              <button
                onClick={copyEmail}
                className="flex w-full items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 text-zinc-200 transition hover:border-emerald-400/40 cursor-pointer"
              >
                <span className="flex items-center gap-2 truncate">
                  <Mail className="h-4 w-4 shrink-0 text-emerald-400" />
                  <span className="truncate">{PROFILE.email}</span>
                </span>
                {copied ? (
                  <Check className="h-4 w-4 shrink-0 text-emerald-400" />
                ) : (
                  <Copy className="h-4 w-4 shrink-0 text-zinc-500" />
                )}
              </button>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 text-zinc-200 transition hover:border-emerald-400/40"
              >
                <span className="flex items-center gap-2">
                  <Github className="h-4 w-4 text-emerald-400" />
                  github.com/Vidit2406
                </span>
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 text-zinc-200 transition hover:border-emerald-400/40"
              >
                <span className="flex items-center gap-2">
                  <Linkedin className="h-4 w-4 text-emerald-400" />
                  LinkedIn Profile
                </span>
              </a>
            </div>
          </SpotlightCard>
        </Reveal>

        {/* Message Form */}
        <Reveal delay={0.1} className="md:col-span-7">
          <SpotlightCard className="h-full p-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Vidit Mishra"
                  className="w-full rounded-lg border border-white/10 bg-[#0B0D10] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-emerald-400/60 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="viditmishra13933@gmail.com"
                  className="w-full rounded-lg border border-white/10 bg-[#0B0D10] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-emerald-400/60 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                  Message
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the role, project, or idea..."
                  className="w-full rounded-lg border border-white/10 bg-[#0B0D10] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-emerald-400/60 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-400 px-5 py-2.5 font-mono text-xs font-medium text-[#0B0D10] transition hover:bg-emerald-300 cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" />
                {sent ? "Draft Opened in Mail App" : "Send Message"}
              </button>
            </form>
          </SpotlightCard>
        </Reveal>
      </div>
    </main>
  );
}