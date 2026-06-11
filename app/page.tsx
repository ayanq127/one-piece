"use client";

import { useRef } from "react";
import { useScroll, useSpring } from "framer-motion";
import Navbar from "@/components/Navbar";
import SunnyScrollCanvas from "@/components/SunnyScrollCanvas";
import StrawHatExperience from "@/components/StrawHatExperience";
import WantedPostersGrid from "@/components/WantedPostersGrid";
import CrewManifest from "@/components/CrewManifest";
import GrandLineFeatures from "@/components/GrandLineFeatures";
import Footer from "@/components/Footer";

const TOTAL_FRAMES = 300;

export default function Home() {
  const containerRef = useRef<HTMLElement>(null);

  // Progress 0 -> 1 across the 700vh sticky sequence
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // One spring-eased progress value drives every scroll-linked component, so
  // the canvas, HUD phases, and overlays all glide together instead of snapping.
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    mass: 0.4,
    restDelta: 0.0002,
  });

  return (
    <main id="top" className="bg-op-navy">
      <Navbar />

      {/* SCROLL SEQUENCE — locked for 700vh */}
      <section ref={containerRef} className="relative h-[700vh]">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <SunnyScrollCanvas
            scrollYProgress={smoothProgress}
            totalFrames={TOTAL_FRAMES}
            imageFolderPath="/images/sunny-sequence"
          />
          <StrawHatExperience scrollYProgress={smoothProgress} />
        </div>
      </section>

      {/* REST OF SITE — scrolls naturally after the sequence */}
      <div className="relative z-20 bg-op-navy">
        <WantedPostersGrid />
        <CrewManifest />
        <GrandLineFeatures />
        <Footer />
      </div>
    </main>
  );
}
