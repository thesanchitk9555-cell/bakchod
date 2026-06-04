type AdSlotProps = {
  slot: string;
  width: number;
  height: number;
  label?: string;
  className?: string;
};

/**
 * AdSlot — drop-in container sized to standard IAB ad units.
 * Replace the inner placeholder with your Google AdSense <ins class="adsbygoogle"> tag.
 * Set data-ad-client / data-ad-slot to your own AdSense IDs.
 */
export function AdSlot({ slot, width, height, label, className = "" }: AdSlotProps) {
  return (
    <div className={`flex flex-col items-center gap-1.5 ${className}`}>
      <span className="text-[10px] uppercase tracking-widest text-muted-foreground/70">
        Advertisement
      </span>
      <div
        id={`ad-${slot}`}
        data-ad-slot={slot}
        data-ad-width={width}
        data-ad-height={height}
        style={{ width, height, maxWidth: "100%" }}
        className="relative flex items-center justify-center overflow-hidden rounded-lg border border-dashed border-neon-pink/40 bg-gradient-to-br from-neon-pink/10 via-neon-violet/10 to-neon-cyan/10 text-center text-xs text-muted-foreground"
      >
        {/*
          <ins class="adsbygoogle"
            style={{ display: "block", width, height }}
            data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
            data-ad-slot="YYYYYYYYYY" />
        */}
        <div className="px-2">
          <div className="font-semibold text-foreground">{label ?? slot}</div>
          <div className="mt-0.5 font-mono text-[10px] tracking-wider text-neon-cyan">
            {width}×{height}
          </div>
        </div>
      </div>
    </div>
  );
}