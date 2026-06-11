"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

function JollyRoger({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      {/* straw hat */}
      <path d="M10 24c0-3 9-7 22-7s22 4 22 7c0 1.6-3 2.4-6 2.8-1-2.2-7-3.8-16-3.8s-15 1.6-16 3.8C13 26.4 10 25.6 10 24z" />
      <path d="M22 18c0-4 4-8 10-8s10 4 10 8c0 1-1 1.6-2 2-1.4-3-4.4-5-8-5s-6.6 2-8 5c-1-.4-2-1-2-2z" />
      {/* skull */}
      <path d="M32 24c-9 0-16 6-16 14 0 5 3 9 7 11l-1 5c0 1 1 2 2 2h2c1 0 2-1 2-2v-3h8v3c0 1 1 2 2 2h2c1 0 2-1 2-2l-1-5c4-2 7-6 7-11 0-8-7-14-16-14zm-7 16a3 3 0 110-6 3 3 0 010 6zm14 0a3 3 0 110-6 3 3 0 010 6z" />
    </svg>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "border-b border-op-gold/60 bg-op-navy/70 backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 sm:px-8">
        <a href="#top" className="group flex items-center gap-3">
          <JollyRoger className="h-9 w-9 text-bright-straw drop-shadow-[0_0_8px_rgba(255,215,0,0.5)] transition-transform group-hover:-rotate-6" />
          <span className="font-pirate text-xl tracking-wider text-parchment sm:text-2xl">
            STRAW HAT PIRATES
          </span>
        </a>

        <a
          href="#crew"
          className="parchment torn-edges relative px-4 py-2 font-pirate text-sm tracking-wide text-op-navy ring-2 ring-marine-red transition-transform hover:-translate-y-0.5 sm:text-base"
        >
          <span className="ink-stamp inline-block rotate-[-3deg] px-1">
            JOIN THE CREW
          </span>
        </a>
      </nav>
    </header>
  );
}
