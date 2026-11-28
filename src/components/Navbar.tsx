"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { motion } from "motion/react";
import { Menu, Terminal, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { CommandPalette } from "@/components/CommandPalette";

const NAV_LINKS = [
  { label: "Overview", href: "/" },
  { label: "Systems", href: "/systems" },
  { label: "Evolution", href: "/evolution" },
  { label: "Field Notes", href: "/writing" },
  { label: "Resume", href: "/resume" },
  { label: "Connect", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0B0D10]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3.5">
        <Link
          href="/"
          className="flex items-center gap-2 font-mono text-sm font-medium text-white transition hover:text-emerald-300"
        >
          <Terminal className="h-4 w-4 text-emerald-400" />
          {PROFILE.handle}
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative rounded-md px-3 py-1.5 font-mono text-xs transition-colors ${
                  isActive ? "text-emerald-300" : "text-zinc-400 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-md border border-emerald-500/30 bg-emerald-500/10"
                  />
                )}
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <CommandPalette />
          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex rounded-md border border-white/10 bg-white/5 p-1.5 text-zinc-300 md:hidden cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <nav className="border-t border-white/10 bg-[#0B0D10] px-6 py-4 md:hidden">
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-2 font-mono text-xs ${
                    isActive
                      ? "border border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                      : "text-zinc-400 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}