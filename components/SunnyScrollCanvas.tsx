"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, type MotionValue } from "framer-motion";

interface SunnyScrollCanvasProps {
  scrollYProgress: MotionValue<number>;
  totalFrames: number;
  imageFolderPath: string;
}

export default function SunnyScrollCanvas({
  scrollYProgress,
  totalFrames,
  imageFolderPath,
}: SunnyScrollCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);

  // target = where scroll wants the frame; display = what's drawn. A rAF loop
  // lerps display toward target each tick so playback never snaps between frames.
  const targetFrame = useRef(0);
  const displayFrame = useRef(0);
  const lastDrawn = useRef(-1);

  const [loaded, setLoaded] = useState(0);
  const [ready, setReady] = useState(false);

  // --- Preload every frame ---
  useEffect(() => {
    let cancelled = false;
    const imgs: HTMLImageElement[] = new Array(totalFrames);
    let count = 0;

    for (let i = 0; i < totalFrames; i++) {
      const img = new Image();
      img.src = `${imageFolderPath}/${i + 1}.png`;
      const onDone = () => {
        if (cancelled) return;
        count++;
        setLoaded(count);
        if (count === totalFrames) setReady(true);
      };
      img.onload = onDone;
      img.onerror = onDone;
      imgs[i] = img;
    }
    imagesRef.current = imgs;

    return () => {
      cancelled = true;
    };
  }, [totalFrames, imageFolderPath]);

  // --- Draw a frame with object-fit: contain + DPR scaling ---
  const render = (index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = imagesRef.current[index];
    const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    const cssW = canvas.clientWidth;
    const cssH = canvas.clientHeight;

    // Resize backing store for crisp Retina/4K output
    if (canvas.width !== cssW * dpr || canvas.height !== cssH * dpr) {
      canvas.width = cssW * dpr;
      canvas.height = cssH * dpr;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.clearRect(0, 0, cssW, cssH);

    if (!img || !img.complete || img.naturalWidth === 0) return;

    // object-fit: contain
    const scale = Math.min(cssW / img.naturalWidth, cssH / img.naturalHeight);
    const drawW = img.naturalWidth * scale;
    const drawH = img.naturalHeight * scale;
    const dx = (cssW - drawW) / 2;
    const dy = (cssH - drawH) / 2;
    ctx.drawImage(img, dx, dy, drawW, drawH);
  };

  // Scroll progress -> target frame (float)
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const clamped = Math.min(1, Math.max(0, v));
    targetFrame.current = clamped * (totalFrames - 1);
  });

  // --- Continuous render loop: ease displayed frame toward target ---
  useEffect(() => {
    let raf = 0;
    const loop = () => {
      const target = targetFrame.current;
      const cur = displayFrame.current;
      const next =
        Math.abs(target - cur) < 0.01 ? target : cur + (target - cur) * 0.2;
      displayFrame.current = next;

      const idx = Math.round(next);
      if (idx !== lastDrawn.current) {
        lastDrawn.current = idx;
        render(idx);
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [ready, totalFrames]);

  // Redraw on resize
  useEffect(() => {
    const onResize = () => {
      lastDrawn.current = -1; // force repaint at new size
      render(Math.round(displayFrame.current));
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const pct = Math.round((loaded / totalFrames) * 100);

  return (
    <div className="absolute inset-0 z-0">
      <canvas
        ref={canvasRef}
        className="h-full w-full"
        style={{ display: "block" }}
      />

      {/* Grand Line ocean vignette */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(10,14,26,0) 38%, rgba(27,79,138,0.28) 72%, rgba(10,14,26,0.92) 100%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          boxShadow: "inset 0 0 200px 60px rgba(10,14,26,0.95)",
        }}
      />

      {/* Loading overlay */}
      {!ready && (
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-op-navy"
        >
          <p className="font-pirate text-3xl tracking-widest text-bright-straw distressed sm:text-5xl">
            SETTING SAIL
          </p>
          <p className="mt-3 font-epic text-sm tracking-[0.3em] text-parchment/70">
            CHARTING THE GRAND LINE — {pct}%
          </p>
          <div className="mt-5 h-1 w-56 overflow-hidden rounded-full bg-parchment/15">
            <div
              className="h-full bg-op-gold transition-[width] duration-150"
              style={{ width: `${pct}%` }}
            />
          </div>
        </motion.div>
      )}
    </div>
  );
}
