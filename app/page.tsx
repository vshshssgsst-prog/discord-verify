import Link from "next/link";
import {
  Shield,
  Sparkles,
  Music,
  Mic,
  Terminal,
  ArrowRight,
  Lock,
  Zap,
  Users,
} from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#050507] text-zinc-100 relative overflow-hidden selection:bg-indigo-500/30">
      {/* Ambient Cosmic Glow */}
      <div className="pointer-events-none absolute top-[-180px] left-1/2 -translate-x-1/2 w-[900px] h-[450px] rounded-full bg-indigo-600/15 blur-[130px]" />
      <div className="pointer-events-none absolute top-[600px] right-[-200px] w-[600px] h-[600px] rounded-full bg-purple-600/10 blur-[140px]" />

      {/* Floating Glass Navbar */}
      <header className="sticky top-4 z-50 max-w-5xl mx-auto px-4">
        <nav className="bg-zinc-950/70 backdrop-blur-md border border-white/[0.08] rounded-2xl px-5 py-3 flex items-center justify-between shadow-2xl">
          <Link href="/" className="flex items-center gap-2.5 font-bold tracking-tight text-lg">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Shield className="w-4 h-4 text-white" />
            </div>
            <span>YOUR BOT</span>
          </Link>

          <div className="hidden md:flex items-center gap-7 text-sm text-zinc-400">
            <a href="#security" className="hover:text-white transition">Security</a>
            <a href="#features" className="hover:text-white transition">Features</a>
            <a href="#voice" className="hover:text-white transition">VoiceMaster</a>
            <Link href="/dashboard" className="hover:text-white transition">Dashboard</Link>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/dashboard"
              className="bg-white text-zinc-950 hover:bg-zinc-200 text-sm font-semibold px-4 py-2 rounded-xl transition flex items-center gap-1.5"
            >
              Dashboard <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center relative z-10">
        <div className="inline-flex items-center gap-2 text-xs font-medium text-indigo-300 bg-indigo-500/10 border border-indigo-500/20 px-3.5 py-1.5 rounded-full mb-6">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Discord&apos;s Premier All-in-One App</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight bg-gradient-to-b from-white via-white to-zinc-400 bg-clip-text text-transparent">
          Elevate your community&apos;s experience.
        </h1>

        <p className="mt-6 text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
          Meet the leading bot for security, moderation, and engagement. Built to streamline server management and protect your community in real time.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <a
            href={`https://discord.com{process.env.DISCORD_CLIENT_ID}&permissions=8&scope=bot%20applications.commands`}
            className="bg-white text-zinc-950 hover:bg-zinc-200 font-semibold px-7 py-3.5 rounded-xl transition shadow-lg shadow-white/5"
          >
            Invite to Discord
          </a>
          <Link
            href="/dashboard"
            className="bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-white font-semibold px-7 py-3.5 rounded-xl transition"
          >
            Open Control Center
          </Link>
        </div>

        {/* Live Stats Strip */}
        <div className="mt-16 grid grid-cols-3 gap-4 max-w-xl mx-auto border-t border-white/[0.07] pt-8">
          <div>
            <div className="text-2xl font-bold text-white">99.9%</div>
            <div className="text-xs text-zinc-500 mt-1">Uptime SLA</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-white">&lt;15ms</div>
            <div className="text-xs text-zinc-500 mt-1">Response Speed</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-white">100+</div>
            <div className="text-xs text-zinc-500 mt-1">Commands &amp; Filters</div>
          </div>
        </div>
      </section>

      {/* Moderation & Security Bento Section */}
      <section id="security" className="max-w-5xl mx-auto px-6 py-20 border-t border-white/[0.06]">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Premium Moderation and Security
          </h2>
          <p className="text-zinc-400 mt-3">
            Keep your community clean and protected with surgical anti-nuke thresholds and automated filters.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {[
            {
              icon: Zap,
              title: "Anti-Nuke",
              desc: "Prevent malicious attacks and griefing with customizable ban and channel-deletion thresholds.",
            },
            {
              icon: Lock,
              title: "Fake Permissions",
              desc: "Strip dangerous Discord API permissions while keeping staff commands running safely.",
            },
            {
              icon: Users,
              title: "Anti-Raid & Verification",
              desc: "Block targeted bot raids with account-age checks, join gates, and OAuth2 verification.",
            },
            {
              icon: Shield,
              title: "Smart Chat Filters",
              desc: "Keep every channel clean automatically with customizable link, invite, and spam filters.",
            },
          ].map((card, i) => (
            <div
              key={i}
              className="group bg-white/[0.02] hover:bg-white/[0.04] border border-white/[0.07] hover:border-indigo-500/30 rounded-2xl p-7 transition"
            >
              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mb-5 text-indigo-400">
                <card.icon className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-semibold text-white">{card.title}</h3>
              <p className="text-zinc-400 text-sm mt-2 leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* All-in-One Features Grid */}
      <section id="features" className="max-w-5xl mx-auto px-6 py-20 border-t border-white/[0.06]">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Countless more Features
          </h2>
          <p className="text-zinc-400 mt-3">
            Everything your server needs in one unified bot—no extra subscriptions required.
          </p>
        </div>

        <div id="voice" className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
          {[
            { icon: Mic, title: "VoiceMaster", desc: "Temporary personalized voice channels with an intuitive control panel." },
            { icon: Music, title: "High-Quality Music", desc: "Uninterrupted queues, audio filters, and seamless playback." },
            { icon: Terminal, title: "Auto Responders", desc: "Custom triggers, reaction roles, and welcome embeds." },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white/[0.02] border border-white/[0.06] rounded-2xl p-6"
            >
              <item.icon className="w-5 h-5 text-purple-400 mb-3" />
              <h4 className="font-semibold text-white">{item.title}</h4>
              <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="max-w-4xl mx-auto px-6 py-20 text-center">
        <div className="bg-gradient-to-b from-indigo-500/10 to-transparent border border-white/[0.08] rounded-3xl p-12">
          <h2 className="text-3xl md:text-4xl font-bold">Get started in your server today.</h2>
          <p className="text-zinc-400 mt-3 max-w-lg mx-auto">
            Configure anti-nuke limits, verification roles, and logging directly from your web dashboard.
          </p>
          <div className="mt-7 flex justify-center gap-4">
            <Link
              href="/dashboard"
              className="bg-white text-zinc-950 hover:bg-zinc-200 font-semibold px-6 py-3 rounded-xl transition"
            >
              Open Dashboard
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.06] py-8 text-center text-xs text-zinc-500">
        © {new Date().getFullYear()} YOUR BOT. All rights reserved.
      </footer>
    </div>
  );
}
