function CompassRose({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      aria-hidden="true"
    >
      <circle cx="100" cy="100" r="78" />
      <circle cx="100" cy="100" r="58" />
      <polygon points="100,18 112,100 100,100" fill="currentColor" />
      <polygon points="100,182 88,100 100,100" fill="currentColor" />
      <polygon points="18,100 100,112 100,100" fill="currentColor" />
      <polygon points="182,100 100,88 100,100" fill="currentColor" />
      <polygon points="100,40 108,100 100,100" fill="currentColor" opacity="0.6" />
      <line x1="100" y1="6" x2="100" y2="22" />
      <line x1="100" y1="178" x2="100" y2="194" />
      <line x1="6" y1="100" x2="22" y2="100" />
      <line x1="178" y1="100" x2="194" y2="100" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-op-gold/30 bg-op-navy px-6 py-20 text-center">
      <CompassRose className="pointer-events-none absolute left-1/2 top-1/2 h-[120%] w-auto -translate-x-1/2 -translate-y-1/2 text-op-gold/[0.06]" />

      <div className="relative z-10">
        <h2 className="mx-auto max-w-4xl font-pirate text-3xl leading-tight text-bright-straw distressed sm:text-5xl">
          THE LEGEND OF THE ONE PIECE WILL NEVER DIE
        </h2>
        <p className="mt-4 font-epic text-xs tracking-[0.4em] text-parchment/60 sm:text-sm">
          GRAND LINE — ALL BLUE — LAUGH TALE
        </p>

        <div className="mx-auto mt-8 h-px w-40 bg-op-gold/40" />
        <p className="mt-6 font-epic text-[10px] tracking-[0.3em] text-parchment/30">
          FAN-MADE TRIBUTE — NO AFFILIATION WITH THE WORLD GOVERNMENT
        </p>
      </div>
    </footer>
  );
}
