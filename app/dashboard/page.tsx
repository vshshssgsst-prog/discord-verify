"use client";

import { useState } from "react";
import { Shield, Save, CheckCircle2, LogIn } from "lucide-react";
import { signIn } from "next-auth/react";

export default function DashboardPage() {
  const [guildId, setGuildId] = useState("");
  const [antiNuke, setAntiNuke] = useState(true);
  const [maxBans, setMaxBans] = useState(3);
  const [logChannel, setLogChannel] = useState("");
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(false);

  async function loadSettings() {
    if (!guildId) return;
    setLoading(true);
    const res = await fetch(`/api/settings?guildId=${guildId}`);
    const data = await res.json();
    setAntiNuke(data.anti_nuke_enabled ?? true);
    setMaxBans(data.max_bans_limit ?? 3);
    setLogChannel(data.log_channel_id ?? "");
    setLoading(false);
  }

  async function saveSettings() {
    if (!guildId) return alert("Enter a Server (Guild) ID first!");
    setLoading(true);
    await fetch("/api/settings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        guild_id: guildId,
        anti_nuke_enabled: antiNuke,
        max_bans_limit: maxBans,
        log_channel_id: logChannel,
      }),
    });
    setLoading(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 p-6">
      <div className="max-w-3xl mx-auto">
        {/* Top Bar */}
        <div className="flex items-center justify-between border-b border-zinc-800 pb-4 mb-8">
          <div className="flex items-center gap-2 font-bold text-xl">
            <Shield className="w-6 h-6 text-orange-500" />
            <span>CONTROL CENTER</span>
          </div>
          <button
            onClick={() => signIn("discord")}
            className="flex items-center gap-2 bg-zinc-900 border border-zinc-700 hover:border-orange-500 px-4 py-2 rounded-lg text-sm transition"
          >
            <LogIn className="w-4 h-4 text-orange-500" /> Login with Discord
          </button>
        </div>

        {/* Server ID Loader */}
        <div className="bg-[#121215] border border-zinc-800 p-5 rounded-xl mb-6 flex gap-3">
          <input
            type="text"
            placeholder="Paste your Discord Server ID..."
            value={guildId}
            onChange={(e) => setGuildId(e.target.value)}
            className="flex-1 bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-orange-500"
          />
          <button
            onClick={loadSettings}
            className="bg-zinc-800 hover:bg-zinc-700 px-4 py-2 rounded-lg text-sm font-medium transition"
          >
            {loading ? "Loading..." : "Load Server"}
          </button>
        </div>

        {/* Protection Modules */}
        <div className="space-y-4">
          <div className="bg-[#121215] border border-zinc-800 p-6 rounded-xl flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-lg">Anti-Nuke Protection</h3>
              <p className="text-sm text-zinc-400">Automatically punish mass bans and channel deletions.</p>
            </div>
            <input
              type="checkbox"
              checked={antiNuke}
              onChange={(e) => setAntiNuke(e.target.checked)}
              className="w-5 h-5 accent-orange-500 cursor-pointer"
            />
          </div>

          <div className="bg-[#121215] border border-zinc-800 p-6 rounded-xl space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Max Bans Threshold (per minute)</label>
              <input
                type="number"
                value={maxBans}
                onChange={(e) => setMaxBans(Number(e.target.value))}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Incident Log Channel ID</label>
              <input
                type="text"
                placeholder="e.g. 123456789012345678"
                value={logChannel}
                onChange={(e) => setLogChannel(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2 text-sm"
              />
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="mt-6 flex items-center justify-end gap-4">
          {saved && (
            <span className="text-emerald-400 text-sm flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4" /> Saved to Database!
            </span>
          )}
          <button
            onClick={saveSettings}
            className="flex items-center gap-2 bg-orange-600 hover:bg-orange-500 text-white font-semibold px-6 py-2.5 rounded-lg transition"
          >
            <Save className="w-4 h-4" /> Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
