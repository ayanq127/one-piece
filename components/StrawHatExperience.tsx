"use client";

import {
  motion,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { captain, shipStats } from "@/data/crewData";

interface StrawHatExperienceProps {
  scrollYProgress: MotionValue<number>;
}

/**
 * Returns an opacity MotionValue that fades a phase in and out across a
 * [start, end] window of total scroll progress (0..1).
 */
function usePhaseOpacity(
  scrollYProgress: MotionValue<number>,
  start: number,
  end: number
) {
  const fade = (end - start) * 0.18;
  return useTransform(
    scrollYProgress,
    [start, start + fade, end - fade, end],
    [0, 1, 1, 0]
  );
}

function MarineWatermark({ char = "海" }: { char?: string }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <span className="kanji-watermark absolute left-[6%] top-[12%] text-[22vw] font-bold leading-none text-parchment/[0.04]">
        {char}
      </span>
      <span className="kanji-watermark absolute right-[4%] bottom-[6%] text-[16vw] font-bold leading-none text-parchment/[0.04]">
        賊
      </span>
    </div>
  );
}

export default function StrawHatExperience({
  scrollYProgress,
}: StrawHatExperienceProps) {
  const heroOpacity = usePhaseOpacity(scrollYProgress, 0.0, 0.34);
  const shipOpacity = usePhaseOpacity(scrollYProgress, 0.34, 0.66);
  const destOpacity = usePhaseOpacity(scrollYProgress, 0.66, 1.0);

  const heroY = useTransform(scrollYProgress, [0, 0.34], [0, -40]);
  const xScale = useTransform(scrollYProgress, [0.72, 0.92], [0.4, 1]);
  const xRotate = useTransform(scrollYProgress, [0.72, 1], [-30, 0]);

  return (
    <div className="pointer-events-none absolute inset-0 z-10">
      <MarineWatermark />

      {/* ===================== PHASE 1 — THE CAPTAIN ===================== */}
      <motion.section
        style={{ opacity: heroOpacity, y: heroY }}
        className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
      >
        <p className="font-pirate text-3xl tracking-[0.25em] text-parchment/90 sm:text-5xl md:text-6xl">
          WANTED
        </p>
        <p className="mt-1 font-epic text-xs tracking-[0.55em] text-marine-red sm:text-base">
          DEAD OR ALIVE
        </p>

        <h1 className="mt-6 font-pirate text-6xl leading-none text-bright-straw distressed sm:text-8xl md:text-[9rem]">
          {captain.name}
        </h1>

        <div className="mt-6 flex items-center gap-3">
          <span className="h-px w-10 bg-op-gold/60" />
          <p className="font-epic text-2xl font-bold tracking-wider text-op-gold sm:text-4xl">
            ฿ {captain.bounty}
          </p>
          <span className="h-px w-10 bg-op-gold/60" />
        </div>

        <p className="mt-5 font-epic text-sm tracking-[0.3em] text-parchment/80 sm:text-lg">
          STRAW HAT PIRATES — {captain.role.toUpperCase()}
        </p>

        <span className="ink-stamp blink mt-7 rotate-[-4deg] bg-parchment/10 px-4 py-1.5 font-pirate text-base tracking-widest sm:text-xl">
          EXTREMELY DANGEROUS
        </span>

        <p className="absolute bottom-8 font-epic text-[10px] tracking-[0.4em] text-parchment/40">
          SCROLL TO SET SAIL ↓
        </p>
      </motion.section>

      {/* ===================== PHASE 2 — THE SHIP ===================== */}
      <motion.section
        style={{ opacity: shipOpacity }}
        className="absolute inset-0 flex items-center justify-between gap-6 px-6 sm:px-12"
      >
        <div className="parchment torn-edges gold-frame max-w-md p-6 sm:p-8">
          <p className="font-epic text-[10px] tracking-[0.4em] text-marine-red">
            MARINE INTELLIGENCE FILE — NO. 0001
          </p>
          <h2 className="mt-2 font-pirate text-4xl leading-none text-op-navy sm:text-5xl">
            VESSEL: THOUSAND SUNNY
          </h2>
          <div className="mt-5 space-y-2.5">
            {shipStats.map((s) => (
              <div
                key={s.label}
                className="flex items-baseline justify-between border-b border-op-navy/20 pb-1.5"
              >
                <span className="font-epic text-xs uppercase tracking-widest text-op-navy/70">
                  {s.label}
                </span>
                <span className="font-epic text-sm font-bold text-op-navy">
                  {s.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="hidden max-w-xs text-right sm:block">
          <span className="ink-stamp blink inline-block rotate-[4deg] bg-marine-red/10 px-5 py-3 font-pirate text-2xl leading-tight tracking-wider text-marine-red md:text-3xl">
            BOUNTY SHIP
            <br />
            INTERCEPT ON SIGHT
          </span>
        </div>
      </motion.section>

      {/* ===================== PHASE 3 — DESTINATION ===================== */}
      <motion.section
        style={{ opacity: destOpacity }}
        className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
      >
        {/* Animated X scar */}
        <motion.svg
          viewBox="0 0 200 200"
          style={{ scale: xScale, rotate: xRotate }}
          className="pointer-events-none absolute h-[60vmin] w-[60vmin] text-marine-red/20"
          fill="none"
          stroke="currentColor"
          strokeWidth={14}
          strokeLinecap="round"
        >
          <line x1="40" y1="40" x2="160" y2="160" />
          <line x1="160" y1="40" x2="40" y2="160" />
        </motion.svg>

        <p className="font-epic text-xs tracking-[0.5em] text-op-gold sm:text-base">
          DESTINATION: RAFTEL (LAUGH TALE)
        </p>

        <blockquote className="mt-6 max-w-3xl font-epic text-3xl font-bold italic leading-snug text-parchment distressed sm:text-5xl md:text-6xl">
          “I&apos;m going to be King of the Pirates”
        </blockquote>

        <p className="mt-6 font-pirate text-lg tracking-[0.25em] text-bright-straw sm:text-2xl">
          GRAND LINE — FINAL SEA — THE NEW WORLD
        </p>

        <span className="ink-stamp blink absolute bottom-10 right-6 rotate-[-3deg] bg-marine-red/10 px-3 py-1.5 font-pirate text-sm tracking-wider text-marine-red sm:text-lg">
          STATUS: ACTIVE THREAT — YONKO LEVEL
        </span>
      </motion.section>
    </div>
  );
}
