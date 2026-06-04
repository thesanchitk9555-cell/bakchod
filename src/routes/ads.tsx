import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/ads")({
  head: () => ({
    meta: [
      { title: "Ad Slots — BakchodWorld" },
      { name: "description", content: "Standard IAB ad unit placements ready for Google AdSense integration on BakchodWorld." },
      { name: "robots", content: "index,follow" },
    ],
  }),
  component: AdsPage,
});

type Slot = {
  id: string;
  name: string;
  w: number;
  h: number;
};

const SLOTS: Slot[] = [
  { id: "rect-3-1", name: "3:1 Rectangle", w: 300, h: 100 },
  { id: "leaderboard", name: "Leaderboard", w: 728, h: 90 },
  { id: "full-banner", name: "Full Banner", w: 468, h: 60 },
  { id: "half-banner", name: "Half Banner", w: 234, h: 60 },
  { id: "vertical-banner", name: "Vertical Banner", w: 120, h: 240 },
  { id: "medium-rectangle", name: "Medium Rectangle", w: 300, h: 250 },
  { id: "pop-under", name: "Pop-under", w: 720, h: 300 },
  { id: "button-1", name: "Button 1", w: 120, h: 90 },
  { id: "button-2", name: "Button 2", w: 120, h: 60 },
  { id: "vertical-rectangle", name: "Vertical Rectangle", w: 240, h: 400 },
  { id: "half-page", name: "Half Page Ad", w: 300, h: 600 },
  { id: "wide-skyscraper", name: "Wide Skyscraper", w: 160, h: 600 },
  { id: "skyscraper", name: "Skyscraper", w: 120, h: 600 },
  { id: "microbar", name: "Microbar", w: 88, h: 31 },
  { id: "square-popup", name: "Square Pop-up", w: 250, h: 250 },
  { id: "large-rectangle", name: "Large Rectangle", w: 336, h: 280 },
  { id: "rectangle", name: "Rectangle", w: 180, h: 150 },
  { id: "square-button", name: "Square Button", w: 125, h: 125 },
];

function AdSlot({ slot }: { slot: Slot }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div
        id={`ad-${slot.id}`}
        data-ad-slot={slot.id}
        data-ad-width={slot.w}
        data-ad-height={slot.h}
        style={{ width: slot.w, height: slot.h }}
        className="relative flex items-center justify-center rounded-lg border border-dashed border-neon-pink/40 bg-gradient-to-br from-neon-pink/10 via-neon-violet/10 to-neon-cyan/10 text-center text-xs text-muted-foreground"
      >
        {/* Google AdSense <ins> goes here. Replace data-ad-client / data-ad-slot with your IDs. */}
        <div className="px-2">
          <div className="font-semibold text-foreground">{slot.name}</div>
          <div className="mt-1 font-mono text-[10px] tracking-wider text-neon-cyan">
            {slot.w}×{slot.h}
          </div>
        </div>
      </div>
      <span className="text-[10px] uppercase tracking-widest text-muted-foreground">{slot.name}</span>
    </div>
  );
}

function AdsPage() {
  return (
    <div className="relative min-h-dvh">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <Link to="/" className="text-lg font-semibold tracking-tight">
          ← bakchodworld
        </Link>
        <span className="text-xs uppercase tracking-widest text-muted-foreground">Ad inventory</span>
      </header>

      <main className="mx-auto max-w-7xl px-6 pb-24">
        <section className="mb-12">
          <p className="text-sm uppercase tracking-[0.3em] text-neon-cyan">Monetization</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
            AdSense ad <span className="text-gradient-neon">inventory</span>
          </h1>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            All standard IAB display ad sizes ready for Google AdSense. Drop your{" "}
            <code className="rounded bg-secondary/40 px-1.5 py-0.5 text-xs">&lt;ins class="adsbygoogle"&gt;</code>{" "}
            tag inside any slot below — each container is sized exactly to the unit it hosts.
          </p>
        </section>

        <div className="flex flex-wrap items-end justify-center gap-10">
          {SLOTS.map((s) => (
            <AdSlot key={s.id} slot={s} />
          ))}
        </div>
      </main>
    </div>
  );
}
