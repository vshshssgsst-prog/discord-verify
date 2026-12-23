"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Save, CheckCircle2, LogIn, AlertCircle, ArrowLeft } from "lucide-react";
import { signIn } from "next-auth/react";

export default function DashboardPage() {
  const [mouse, setMouse] = useState({ x: -500, y: -500 });
  const [guildId, setGuildId] = useState("");
  const [antiNuke, setAntiNuke] = useState(true);
  const [maxBans, setMaxBans] = useState(3);
  const [logChannel, setLogChannel] = useState("");
  const [status, setStatus] = useState<{ type: "ok" | "err"; msg: string } | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      setMouse({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  async function loadSettings() {
    if (!guildId.trim()) {
      setStatus({ type: "err", msg: "Enter a Discord Server ID first." });
      return;
    }
    setLoading(true);
    setStatus(null);
    try {
      const res = await fetch(`/api/settings?guildId=${guildId.trim()}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to load server");
      setAntiNuke(data.anti_nuke_enabled ?? true);
      setMaxBans(data.max_bans_limit ?? 3);
      setLogChannel(data.log_channel_id ?? "");
      setStatus({ type: "ok", msg: "Server config loaded." });
    } catch (err: any) {
      setStatus({ type: "err", msg: err.message || "Error loading settings." });
    } finally {
      setLoading(false);
    }
  }

  async function saveSettings() {
    if (!guildId.trim()) {
      setStatus({ type: "err", msg: "Enter a Discord Server ID first." });
      return;
    }
    setLoading(true);
    setStatus(null);
    try {
      const res = await fetch("/api/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          guild_id: guildId.trim(),
          anti_nuke_enabled: antiNuke,
          max_bans_limit: maxBans,
          log_channel_id: logChannel.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to save");
      setStatus({ type: "ok", msg: "Saved to database." });
    } catch (err: any) {
      setStatus({ type: "err", msg: err.message || "Save failed." });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#070709] text-zinc-100 relative overflow-x-hidden selection:bg-red-500/30">
      {/* Red Cursor Spotlight */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background: `radial-gradient(520px circle at ${mouse.x}px ${mouse.y}px, rgba(220, 38, 38, 0.14), transparent 70%)`,
        }}
      />

      {/* Subtle Grid Texture */}
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Top Bar */}
      <header className="relative z-10 border-b border-white/[0.06] bg-[#070709]/80 backdrop-blur-md">
        <div className="max-w-3xl mx-auto px-5 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="text-zinc-400 hover:text-white transition flex items-center gap-1.5 text-xs font-mono"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> HOME
            </Link>
            <span className="text-zinc-700">/</span>
            <span className="flex items-center gap-2 font-mono text-sm font-semibold tracking-wider text-white">
              <span className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_10px_#ef4444]" />
              BLEEOD // PANEL
            </span>
          </div>

          <button
            onClick={() => signIn("discord")}
            className="flex items-center gap-2 bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] hover:border-red-500/40 px-3.5 py-2 rounded-md text-xs font-mono transition"
          >
            <LogIn className="w-3.5 h-3.5 text-red-500" /> Discord Login
          </button>
        </div>
      </header>

      {/* Main Panel */}
      <main className="relative z-10 max-w-3xl mx-auto px-5 py-12">
        <div className="mb-6">
          <p className="text-[11px] font-mono uppercase tracking-widest text-red-400">
            01 // Target Guild
          </p>
          <h1 className="text-2xl font-semibold text-white mt-1">Server Control Center</h1>
        </div>

        {/* Server ID Loader */}
        <div className="bg-[#0c0c0f]/90 border border-white/[0.07] p-4 rounded-lg mb-6 flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            placeholder="Paste Discord Server ID (e.g. 123456789012345678)"
            value={guildId}
            onChange={(e) => setGuildId(e.target.value)}
            className="flex-1 bg-[#070709] border border-white/[0.08] focus:border-red-500/60 rounded-md px-3.5 py-2.5 text-sm font-mono text-zinc-100 placeholder:text-zinc-600 focus:outline-none"
          />
          <button
            onClick={loadSettings}
            disabled={loading}
            className="bg-white/[0.06] hover:bg-white/[0.11] border border-white/[0.08] px-4 py-2.5 rounded-md text-xs font-mono uppercase tracking-wider font-medium transition disabled:opacity-50"
          >
            {loading ? "Working..." : "Load Config"}
          </button>
        </div>

        {/* Modules */}
        <div className="space-y-4">
          <div className="bg-[#0c0c0f]/90 border border-white/[0.07] hover:border-red-500/30 p-6 rounded-lg flex items-center justify-between transition">
            <div>
              <span className="text-[10px] font-mono text-red-400">SEC-01</span>
              <h3 className="font-semibold text-base text-white mt-0.5">Anti-Nuke Protection</h3>
              <p className="text-xs text-zinc-400 mt-1">
                Automatically strip roles on mass bans or channel deletions.
              </p>
            </div>
            <input
              type="checkbox"
              checked={antiNuke}
              onChange={(e) => setAntiNuke(e.target.checked)}
              className="w-5 h-5 accent-red-600 cursor-pointer"
            />
          </div>

          <div className="bg-[#0c0c0f]/90 border border-white/[0.07] p-6 rounded-lg space-y-5">
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2">
                Max Bans Threshold (per minute)
              </label>
              <input
                type="number"
                min={1}
                max={20}
                value={maxBans}
                onChange={(e) => setMaxBans(Number(e.target.value))}
                className="w-full bg-[#070709] border border-white/[0.08] focus:border-red-500/60 rounded-md px-3.5 py-2.5 text-sm font-mono focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2">
                Incident Log Channel ID
              </label>
              <input
                type="text"
                placeholder="e.g. 123456789012345678"
                value={logChannel}
                onChange={(e) => setLogChannel(e.target.value)}
                className="w-full bg-[#070709] border border-white/[0.08] focus:border-red-500/60 rounded-md px-3.5 py-2.5 text-sm font-mono placeholder:text-zinc-600 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Status & Save Bar */}
        <div className="mt-6 flex items-center justify-between gap-4">
          <div>
            {status && (
              <span
                className={`text-xs font-mono flex items-center gap-1.5 ${
                  status.type === "ok" ? "text-emerald-400" : "text-red-400"
                }`}
              >
                {status.type === "ok" ? (
                  <CheckCircle2 className="w-4 h-4" />
                ) : (
                  <AlertCircle className="w-4 h-4" />
                )}
                {status.msg}
              </span>
            )}
          </div>

          <button
            onClick={saveSettings}
            disabled={loading}
            className="flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white text-xs font-mono uppercase tracking-wider font-semibold px-5 py-3 rounded-md transition shadow-[0_0_20px_rgba(220,38,38,0.25)] disabled:opacity-50"
          >
            <Save className="w-4 h-4" /> Save Changes
          </button>
        </div>
      </main>
    </div>
  );
}
