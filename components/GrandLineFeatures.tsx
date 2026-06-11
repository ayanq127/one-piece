"use client";

import { motion } from "framer-motion";
import { grandLineFeatures } from "@/data/crewData";

export default function GrandLineFeatures() {
  return (
    <section className="relative px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 text-center">
          <p className="font-epic text-xs tracking-[0.5em] text-op-gold">
            POWERS OF THE GRAND LINE
          </p>
          <h2 className="mt-2 font-pirate text-5xl text-parchment distressed sm:text-7xl">
            FORCES OF THE NEW WORLD
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {grandLineFeatures.map((f, i) => (
            <motion.div
              key={f.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.6,
                delay: i * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{
                y: -8,
                transition: { type: "spring", stiffness: 300, damping: 22 },
              }}
              className="gold-frame relative overflow-hidden rounded-sm bg-op-navy/80 p-7"
            >
              {/* gold top border accent */}
              <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-op-gold to-transparent" />

              <p className="font-epic text-[10px] tracking-[0.4em] text-op-gold">
                {f.subtitle.toUpperCase()}
              </p>
              <h3 className="mt-2 font-pirate text-4xl text-bright-straw sm:text-5xl">
                {f.title}
              </h3>
              <p className="mt-4 font-epic text-sm leading-relaxed text-parchment/80">
                {f.body}
              </p>

              <ul className="mt-5 space-y-2">
                {f.branches.map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-2 font-epic text-xs text-parchment/70"
                  >
                    <span className="mt-1 inline-block h-1.5 w-1.5 shrink-0 rotate-45 bg-op-gold" />
                    {b}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
