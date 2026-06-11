"use client";

import { motion } from "framer-motion";
import { crew, devilFruitUsers } from "@/data/crewData";

export default function CrewManifest() {
  return (
    <section id="manifest" className="relative px-5 py-24 sm:px-8">
      <div className="mx-auto grid w-full max-w-5xl grid-cols-1 gap-4 md:grid-cols-3">
        {/* Manifest — spans 2 cols on desktop */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="parchment torn-edges gold-frame md:col-span-2 p-5 sm:p-6"
        >
          <h3 className="font-pirate text-3xl text-op-navy sm:text-4xl">
            CREW MANIFEST
          </h3>
          <p className="mb-3 font-epic text-[10px] tracking-[0.35em] text-marine-red">
            KNOWN AFFILIATES — STRAW HAT PIRATES
          </p>
          <ul className="grid grid-cols-1 gap-x-6 gap-y-1.5 sm:grid-cols-2">
            {crew.map((m) => (
              <li
                key={m.id}
                className="flex items-baseline justify-between border-b border-op-navy/15 pb-1"
              >
                <span className="font-epic text-xs font-bold text-op-navy sm:text-sm">
                  {m.name}
                  <span className="block text-[10px] font-normal text-op-navy/60">
                    {m.role}
                  </span>
                </span>
                <span className="font-epic text-[11px] font-bold text-marine-red">
                  ฿{m.bounty}
                </span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Devil Fruit users */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="parchment torn-edges gold-frame p-5 sm:p-6"
        >
          <h3 className="font-pirate text-2xl text-op-navy sm:text-3xl">
            DEVIL FRUIT USERS
          </h3>
          <p className="mb-3 font-epic text-[10px] tracking-[0.3em] text-marine-red">
            CONFIRMED ABILITIES
          </p>
          <ul className="space-y-2.5">
            {devilFruitUsers.map((m) => (
              <li key={m.id} className="border-b border-op-navy/15 pb-1.5">
                <p className="font-epic text-xs font-bold text-op-navy">
                  {m.name.split(" ").slice(-1)}
                </p>
                <p className="font-epic text-[10px] text-op-navy/70">
                  {m.devilFruit}
                </p>
                <span className="ink-stamp inline-block px-1 text-[8px]">
                  {m.fruitType}
                </span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
