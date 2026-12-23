"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { ArrowUpRight, Check, Copy, Terminal } from "lucide-react";

export default function HomePage() {
  const [mouse, setMouse] = useState({ x: -500, y: -500 });
  const [copied, setCopied] = useState<string | null>(null);

  const clientId = process.env.NEXT_PUBLIC_DISCORD_CLIENT_ID || "";
  const inviteUrl = `https://discord.com{clientId}&permissions=8&scope=bot%20applications.commands`;

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      setMouse({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  function copyCommand(cmd: string) {
    navigator.clipboard.writeText(cmd);
    setCopied(cmd);
    setTimeout(() => setCopied(null), 1600);
  }

  return (
    <div className="min-h-screen bg-[#070709] text-zinc-100 relative overflow-x-hidden selection:bg-red-500/30">
      {/* Red Cursor Spotlight */}
      <div
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(520px circle at ${mouse.x}px ${mouse.y}px, rgba(220, 38, 38, 0.14), transparent 70%)`,
        }}
      />

      {/* Subtle Top Grid Texture */}
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Navbar */}
      <header className="relative z-10 border-b border-white/[0.06] bg-[#070709]/80 backdrop-blur-md sticky top-0">
        <div className="max-w-5xl mx-auto px-5 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 font-mono text-sm font-semibold tracking-wider text-white">
            <span className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_10px_#ef4444]" />
            EMBER//BOT
          </Link>

          <nav className="hidden sm:flex items-center gap-7 text-xs font-mono uppercase tracking-wider text-zinc-400">
            <a href="#modules" className="hover:text-white transition">Modules</a>
            <a href="#commands" className="hover:text-white transition">Commands</a>
            <Link href="/dashboard" className="hover:text-white transition">Control Center</Link>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={inviteUrl}
              target="_blank"
              rel="noreferrer"
              className="text-xs font-mono text-zinc-300 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] px-3.5 py-2 rounded-md transition"
            >
              + Invite
            </a>
            <Link
              href="/dashboard"
              className="text-xs font-mono font-semibold text-white bg-red-600 hover:bg-red-500 px-3.5 py-2 rounded-md transition shadow-[0_0_20px_rgba(220,38,38,0.25)]"
            >
              Dashboard
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <main className="relative z-10 max-w-5xl mx-auto px-5 pt-24 pb-20">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-red-400 bg-red-500/10 border border-red-500/20 px-3 py-1 rounded">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
            Real-Time Defense &amp; Control
          </div>

          <h1 className="mt-6 text-4xl sm:text-6xl font-bold tracking-tight text-white leading-[1.08]">
            Lock down your server before damage happens.
          </h1>

          <p className="mt-5 text-base text-zinc-400 leading-relaxed max-w-xl">
            Sub-second anti-nuke protection, web OAuth2 verification, and live server controls. Built clean without bloated commands or paywalls.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white text-sm font-medium px-5 py-2.5 rounded-md transition shadow-[0_0_25px_rgba(220,38,38,0.3)]"
            >
              Open Control Center <ArrowUpRight className="w-4 h-4" />
            </Link>
            <a
              href={inviteUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-[#101014] hover:bg-[#16161c] text-zinc-200 border border-white/[0.08] hover:border-red-500/40 text-sm font-medium px-5 py-2.5 rounded-md transition"
            >
              Add to Discord
            </a>
          </div>
        </div>

        {/* Phase 01 — Modules */}
        <section id="modules" className="mt-24 pt-14 border-t border-white/[0.06]">
          <div className="flex items-center justify-between mb-8">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-widest text-red-400">
                01 // Protection Layer
              </p>
              <h2 className="text-2xl font-semibold text-white mt-1">Core Systems</h2>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {
                code: "MOD-01",
                title: "Anti-Nuke Engine",
                desc: "Tracks mass bans, channel wipes, role edits, and webhook spam—stripping permissions instantly.",
              },
              {
                code: "MOD-02",
                title: "OAuth2 Verification",
                desc: "Verifies members externally before assigning roles, stopping bot raids and alt waves cold.",
              },
              {
                code: "MOD-03",
                title: "Live Web Panel",
                desc: "Toggle modules, adjust ban limits, and switch log channels in real time from any browser.",
              },
            ].map((item) => (
              <div
                key={item.code}
                className="group bg-[#0c0c0f]/90 border border-white/[0.07] hover:border-red-500/40 rounded-lg p-6 transition"
              >
                <span className="text-[10px] font-mono text-zinc-500 group-hover:text-red-400 transition">
                  {item.code}
                </span>
                <h3 className="text-base font-semibold text-white mt-2">{item.title}</h3>
                <p className="text-xs text-zinc-400 mt-2 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Phase 02 — Commands */}
        <section id="commands" className="mt-20 pt-14 border-t border-white/[0.06]">
          <p className="text-[11px] font-mono uppercase tracking-widest text-red-400">
            02 // CLI &amp; Setup
          </p>
          <h2 className="text-2xl font-semibold text-white mt-1 mb-6">Quick Commands</h2>

          <div className="bg-[#0c0c0f]/90 border border-white/[0.07] rounded-lg overflow-hidden">
            <div className="px-4 py-2.5 border-b border-white/[0.06] flex items-center justify-between text-[11px] font-mono text-zinc-500">
              <span className="flex items-center gap-2">
                <Terminal className="w-3.5 h-3.5 text-red-500" /> discord-shell
              </span>
              <span>click row to copy</span>
            </div>
            <div className="divide-y divide-white/[0.05]">
              {[
                { cmd: "/antinuke enable", note: "Activates real-time guild protection" },
                { cmd: "/antinuke limit bans:3", note: "Sets max ban threshold per minute" },
                { cmd: "/verify panel", note: "Sends your OAuth2 verification embed" },
                { cmd: "/logs channel #security", note: "Routes all audit triggers to a log channel" },
              ].map((row) => (
                <button
                  key={row.cmd}
                  onClick={() => copyCommand(row.cmd)}
                  className="w-full px-4 py-3.5 flex items-center justify-between text-left hover:bg-red-500/[0.04] transition group"
                >
                  <div>
                    <code className="text-sm font-mono text-zinc-200 group-hover:text-red-300 transition">
                      {row.cmd}
                    </code>
                    <p className="text-xs text-zinc-500 mt-0.5">{row.note}</p>
                  </div>
                  <span className="text-zinc-500 group-hover:text-white">
                    {copied === row.cmd ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/[0.06] py-8">
        <div className="max-w-5xl mx-auto px-5 flex items-center justify-between text-xs font-mono text-zinc-500">
          <span>EMBER//BOT</span>
          <div className="flex gap-6">
            <Link href="/dashboard" className="hover:text-zinc-300 transition">Dashboard</Link>
            <a href={inviteUrl} target="_blank" rel="noreferrer" className="hover:text-zinc-300 transition">
              Invite
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
