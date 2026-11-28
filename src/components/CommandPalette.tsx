"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, Copy, Search, Terminal } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const NAV_ITEMS = [
  { label: "01 // Overview", href: "/" },
  { label: "02 // Selected Systems", href: "/systems" },
  { label: "03 // Evolution & Skills", href: "/evolution" },
  { label: "04 // Field Notes (Blog)", href: "/writing" },
  { label: "05 // Resume & PDF", href: "/resume" },
  { label: "06 // Connect", href: "/contact" },
];

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const copyEmail = async () => {
    await navigator.clipboard.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-white/5 px-2.5 py-1.5 font-mono text-xs text-zinc-400 transition hover:border-white/20 hover:text-zinc-200 cursor-pointer"
      >
        <Search className="h-3.5 w-3.5" />
        <span className="hidden sm:inline">Navigate</span>
        <kbd className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] text-zinc-300">Ctrl K</kbd>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-24 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -8 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md overflow-hidden rounded-xl border border-white/15 bg-[#11151C] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 font-mono text-xs text-zinc-400">
                <span className="flex items-center gap-2">
                  <Terminal className="h-3.5 w-3.5 text-emerald-400" />
                  vidit.lab // quick jump
                </span>
                <span className="text-[10px]">ESC to close</span>
              </div>

              <div className="p-2">
                <div className="px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                  Pages
                </div>
                {NAV_ITEMS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between rounded-lg px-3 py-2 font-mono text-xs text-zinc-300 transition hover:bg-white/5 hover:text-emerald-300"
                  >
                    {item.label}
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-50" />
                  </Link>
                ))}

                <div className="mt-2 border-t border-white/10 pt-2">
                  <div className="px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    Actions
                  </div>
                  <button
                    onClick={copyEmail}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2 font-mono text-xs text-zinc-300 transition hover:bg-white/5 hover:text-emerald-300 cursor-pointer"
                  >
                    <span>{copied ? "Email copied to clipboard" : `Copy ${PROFILE.email}`}</span>
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5 opacity-60" />
                    )}
                  </button>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-lg px-3 py-2 font-mono text-xs text-zinc-300 transition hover:bg-white/5 hover:text-emerald-300"
                  >
                    <span>Open GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}