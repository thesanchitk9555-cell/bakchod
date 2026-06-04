import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Video, Zap, Globe2, Shield, Sparkles, ArrowRight, Play } from "lucide-react";
import { ParticleField } from "@/components/ParticleField";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { AdSlot } from "@/components/AdSlot";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "BakchodWorld — Random Video Chat, Reimagined" },
      { name: "description", content: "Match instantly with people worldwide on BakchodWorld — a neon-charged random video chat built for the next generation." },
      { property: "og:title", content: "BakchodWorld — Random Video Chat, Reimagined" },
      { property: "og:description", content: "Match instantly with people worldwide on BakchodWorld — a neon-charged random video chat built for the next generation." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="relative min-h-dvh overflow-hidden">
      {/* Skip link for keyboard users */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-background focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-foreground focus:outline-none focus:ring-2 focus:ring-neon-pink"
      >
        Skip to main content
      </a>
      {/* Particle background */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <ParticleField />
      </div>

      {/* Nav */}
      <header className="relative z-20 mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <a href="#" className="flex items-center gap-2" aria-label="BakchodWorld home">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-neon-pink to-neon-violet shadow-neon">
            <Sparkles className="h-4 w-4 text-background" aria-hidden="true" />
          </span>
          <span className="text-lg font-semibold tracking-tight">bakchodworld</span>
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
          <a href="#features" className="transition-colors hover:text-foreground">Features</a>
          <a href="#how" className="transition-colors hover:text-foreground">How it works</a>
          <a href="#safety" className="transition-colors hover:text-foreground">Safety</a>
        </nav>
        <button className="rounded-full border border-border bg-secondary/40 px-5 py-2 text-sm font-medium backdrop-blur transition-all hover:border-neon-pink hover:text-neon-pink">
          Sign in
        </button>
      </header>

      {/* Header leaderboard ad */}
      <div className="relative z-10 mx-auto flex max-w-7xl justify-center px-6 pb-2">
        <AdSlot slot="header-leaderboard" width={728} height={90} label="Leaderboard" />
      </div>

      <main id="main">
      {/* Hero */}
      <section aria-labelledby="hero-heading" className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 pt-16 pb-24 md:pt-24 lg:grid-cols-[1fr_160px]">
        <div className="flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full border border-border glass-panel px-4 py-1.5 text-xs uppercase tracking-widest text-muted-foreground"
        >
          <span className="h-2 w-2 animate-pulse rounded-full bg-neon-cyan shadow-cyan" />
          2.4M people online now
        </motion.div>

        <motion.h1
          id="hero-heading"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mt-8 max-w-4xl text-5xl font-bold leading-[1.05] tracking-tighter sm:text-6xl md:text-7xl lg:text-8xl"
        >
          Strangers become <span className="text-gradient-neon">sparks</span> in a heartbeat.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-6 max-w-xl text-base text-muted-foreground sm:text-lg"
        >
          One tap. One face. Endless possibility. BakchodWorld drops you into face-to-face chats with people across the planet — no swiping, no waiting.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-10 flex flex-col items-center gap-3 sm:flex-row"
        >
          <button className="group relative flex items-center gap-2 rounded-full bg-gradient-to-r from-neon-pink via-neon-violet to-accent px-8 py-4 text-base font-semibold text-background shadow-neon transition-transform hover:scale-105 animate-pulse-glow">
            <Play className="h-4 w-4 fill-background" />
            Start chatting free
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
          <button className="rounded-full border border-border glass-panel px-8 py-4 text-base font-medium transition-colors hover:border-neon-cyan hover:text-neon-cyan">
            Watch demo
          </button>
        </motion.div>

        {/* Video preview mock */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="relative mt-20 w-full max-w-5xl"
        >
          <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-neon-pink/30 via-neon-violet/30 to-neon-cyan/30 opacity-70 blur-3xl" />
          <div className="relative grid gap-4 rounded-3xl border border-border glass-panel p-4 sm:grid-cols-2 sm:p-6">
            <VideoTile name="Alex • Berlin" hue="from-neon-pink/40 to-neon-violet/40" delay={0} />
            <VideoTile name="You • Live" hue="from-neon-cyan/40 to-neon-violet/40" delay={0.2} self />
          </div>
        </motion.div>

        {/* Stats */}
        <div className="mt-16 grid w-full max-w-3xl grid-cols-3 gap-4 text-center">
          {[
            { v: "190+", l: "Countries" },
            { v: "<2s", l: "Avg match time" },
            { v: "4.8★", l: "App rating" },
          ].map((s) => (
            <div key={s.l} className="rounded-2xl border border-border glass-panel px-4 py-5">
              <div className="text-2xl font-bold text-gradient-neon sm:text-3xl">{s.v}</div>
              <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{s.l}</div>
            </div>
          ))}
        </div>
        </div>

        {/* Sidebar skyscraper ad (desktop only) */}
        <aside className="hidden lg:block">
          <div className="sticky top-24 flex flex-col gap-6">
            <AdSlot slot="sidebar-wide-skyscraper" width={160} height={600} label="Wide Skyscraper" />
            <AdSlot slot="sidebar-medium-rectangle" width={300} height={250} label="Medium Rectangle" className="-ml-20" />
          </div>
        </aside>
      </section>

      {/* In-feed billboard ad */}
      <div className="relative z-10 mx-auto flex max-w-7xl justify-center px-6 py-8">
        <AdSlot slot="feed-large-rectangle" width={336} height={280} label="Large Rectangle" />
      </div>

      {/* Features */}
      <section id="features" className="relative z-10 mx-auto max-w-7xl px-6 py-24">
        <div className="mb-16 max-w-2xl">
          <p className="text-sm uppercase tracking-[0.3em] text-neon-cyan">Built for instant chemistry</p>
          <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
            Everything you need to <span className="text-gradient-neon">vibe</span>.
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <Feature
            icon={<Zap className="h-5 w-5" />}
            title="Instant matching"
            desc="Smart routing connects you to someone interesting in under two seconds — no awkward waiting room."
          />
          <Feature
            icon={<Globe2 className="h-5 w-5" />}
            title="Global by default"
            desc="Filter by language or region. Or don't — and let the world surprise you."
          />
          <Feature
            icon={<Shield className="h-5 w-5" />}
            title="Safety first"
            desc="On-device moderation, one-tap reporting, and verified humans only. We've got your back."
          />
          <Feature
            icon={<Sparkles className="h-5 w-5" />}
            title="Live filters & FX"
            desc="Real-time AR effects, neon backdrops, and voice-reactive visuals that move with the moment."
          />
          <Feature
            icon={<Video className="h-5 w-5" />}
            title="HD video, low data"
            desc="Crystal-clear streams that adapt to your network — chat on 5G or shaky café Wi-Fi."
          />
          <Feature
            icon={<ArrowRight className="h-5 w-5" />}
            title="One-tap reconnect"
            desc="Hit it off? Save the spark. Reconnect later without ever swapping numbers."
          />
        </div>
      </section>

      {/* In-feed half-page + medium rectangle row */}
      <div className="relative z-10 mx-auto flex max-w-7xl flex-wrap items-start justify-center gap-8 px-6 py-8">
        <AdSlot slot="feed-half-page" width={300} height={600} label="Half Page Ad" />
        <div className="flex flex-col gap-6">
          <AdSlot slot="feed-medium-rectangle" width={300} height={250} label="Medium Rectangle" />
          <AdSlot slot="feed-square-popup" width={250} height={250} label="Square Pop-up" />
        </div>
      </div>

      {/* How it works */}
      <section id="how" className="relative z-10 mx-auto max-w-7xl px-6 py-24">
        <div className="rounded-3xl border border-border glass-panel p-8 sm:p-14">
          <p className="text-sm uppercase tracking-[0.3em] text-neon-pink">How it works</p>
          <h2 className="mt-4 max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl">
            Three taps to your next favorite stranger.
          </h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              { n: "01", t: "Drop in", d: "Open BakchodWorld. Pick a vibe — chill, hype, deep, or random." },
              { n: "02", t: "Get matched", d: "We find someone live, nearby or worldwide, in seconds." },
              { n: "03", t: "Connect", d: "Talk, laugh, swap playlists. Tap save if you click." },
            ].map((s) => (
              <div key={s.n} className="relative">
                <div className="font-mono text-6xl font-bold text-gradient-neon">{s.n}</div>
                <h3 className="mt-4 text-xl font-semibold">{s.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pre-CTA full banner */}
      <div className="relative z-10 mx-auto flex max-w-7xl justify-center px-6 py-8">
        <AdSlot slot="pre-cta-full-banner" width={468} height={60} label="Full Banner" />
      </div>

      {/* CTA */}
      <section id="safety" className="relative z-10 mx-auto max-w-7xl px-6 py-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-neon-pink/15 via-neon-violet/10 to-neon-cyan/15 p-12 sm:p-20"
        >
          <div className="absolute inset-0 -z-10 bg-gradient-to-br from-neon-pink/20 via-transparent to-neon-cyan/20 blur-3xl" />
          <h2 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">
            Your next <span className="text-gradient-neon">conversation</span> is one tap away.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-muted-foreground">
            Join 2 million+ Gen Z and millennials sparking real connections every night.
          </p>
          <button className="mt-10 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-neon-pink via-neon-violet to-accent px-10 py-5 text-lg font-semibold text-background shadow-neon transition-transform hover:scale-105 animate-pulse-glow">
            <Play className="h-5 w-5 fill-background" />
            Start chatting — it's free
          </button>
        </motion.div>
      </section>
      </main>

      {/* Footer leaderboard ad */}
      <div className="relative z-10 mx-auto flex max-w-7xl justify-center px-6 pb-6">
        <AdSlot slot="footer-leaderboard" width={728} height={90} label="Leaderboard" />
      </div>

      <footer className="relative z-10 mx-auto max-w-7xl border-t border-border px-6 py-8 text-sm text-muted-foreground">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <span>© 2026 BakchodWorld. Made for the curious.</span>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-foreground">Privacy</a>
            <a href="#" className="hover:text-foreground">Terms</a>
            <a href="#" className="hover:text-foreground">Community</a>
            <ReducedMotionToggle />
          </div>
        </div>
      </footer>
    </div>
  );
}

function ReducedMotionToggle() {
  const { reducedMotion, toggle } = useReducedMotion();
  return (
    <button
      onClick={toggle}
      className="flex items-center gap-2 rounded-full border border-border px-3 py-1 text-xs transition-colors hover:border-neon-pink hover:text-foreground"
      aria-pressed={reducedMotion}
      title="Toggle reduced motion"
    >
      <span aria-hidden="true" className={`h-2 w-2 rounded-full ${reducedMotion ? "bg-muted-foreground" : "bg-neon-cyan"}`} />
      <span>Reduce motion: {reducedMotion ? "on" : "off"}</span>
    </button>
  );
}

function VideoTile({ name, hue, delay = 0, self = false }: { name: string; hue: string; delay?: number; self?: boolean }) {
  return (
    <motion.div
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 6, repeat: Infinity, delay, ease: "easeInOut" }}
      className={`relative aspect-[4/5] overflow-hidden rounded-2xl border border-border bg-gradient-to-br ${hue} sm:aspect-video`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.15),transparent_60%)]" />
      <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-background/40 px-3 py-1 text-xs backdrop-blur">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-neon-cyan" />
        LIVE
      </div>
      {self && (
        <div className="absolute right-4 top-4 rounded-full bg-neon-pink/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest text-background">
          You
        </div>
      )}
      <div className="absolute bottom-4 left-4 text-sm font-medium">{name}</div>
    </motion.div>
  );
}

function Feature({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      className="group relative overflow-hidden rounded-2xl border border-border glass-panel p-6 transition-all hover:border-neon-pink/60"
    >
      <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-neon-pink/20 opacity-0 blur-3xl transition-opacity group-hover:opacity-100" />
      <div className="relative grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-neon-pink/30 to-neon-violet/30 text-neon-pink">
        {icon}
      </div>
      <h3 className="relative mt-5 text-lg font-semibold">{title}</h3>
      <p className="relative mt-2 text-sm leading-relaxed text-muted-foreground">{desc}</p>
    </motion.div>
  );
}
