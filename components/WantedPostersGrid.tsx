"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { allMembers, type CrewMember } from "@/data/crewData";

function PosterCard({ member, index }: { member: CrewMember; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40, rotate: index % 2 ? 2 : -2 }}
      whileInView={{ opacity: 1, y: 0, rotate: index % 2 ? 1 : -1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.6,
        delay: (index % 5) * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{
        y: -10,
        rotate: 0,
        scale: 1.03,
        transition: { type: "spring", stiffness: 300, damping: 20 },
      }}
      className="parchment torn-edges group relative cursor-default p-4 shadow-[0_10px_30px_rgba(0,0,0,0.55)] transition-shadow hover:shadow-[0_18px_50px_rgba(212,160,23,0.4)]"
    >
      {/* Approved marine stamp */}
      <span className="ink-stamp absolute right-3 top-12 z-10 rotate-[15deg] bg-marine-red/5 px-2 py-1 font-pirate text-xs tracking-widest opacity-80">
        APPROVED
      </span>

      <p className="text-center font-pirate text-2xl tracking-wide text-op-navy">
        WANTED
      </p>
      <p className="text-center font-epic text-[9px] tracking-[0.45em] text-marine-red">
        DEAD OR ALIVE
      </p>

      {/* Mugshot — wanted photo */}
      <div className="relative my-3 h-32 overflow-hidden border-2 border-op-navy/40 bg-gradient-to-b from-op-navy/10 to-op-navy/30 grayscale-[0.35] sepia-[0.25]">
        <Image
          src={member.image}
          alt={member.name}
          fill
          unoptimized
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
          className="object-cover object-top transition-transform duration-300 group-hover:scale-110"
        />
      </div>

      <h3 className="text-center font-pirate text-xl leading-tight text-op-navy">
        {member.name}
      </h3>
      <p className="text-center font-epic text-[10px] italic text-op-navy/70">
        “{member.epithet}”
      </p>
      <p className="mt-1 text-center font-epic text-[10px] uppercase tracking-widest text-op-navy/60">
        {member.role}
      </p>

      <div className="mt-3 border-t-2 border-double border-op-navy/40 pt-2">
        <p className="text-center font-epic text-xs tracking-widest text-op-navy/60">
          BOUNTY
        </p>
        <p className="text-center font-pirate text-2xl text-op-navy">
          ฿ {member.bounty}
        </p>
      </div>
    </motion.article>
  );
}

export default function WantedPostersGrid() {
  return (
    <section id="crew" className="relative px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 text-center">
          <p className="font-epic text-xs tracking-[0.5em] text-marine-red">
            MARINE HEADQUARTERS — MOST WANTED
          </p>
          <h2 className="mt-2 font-pirate text-5xl text-bright-straw distressed sm:text-7xl">
            THE STRAW HAT CREW
          </h2>
          <p className="mx-auto mt-3 max-w-xl font-epic text-sm text-parchment/70">
            Ten pirates. One dream. A combined bounty that shakes the very
            foundations of the World Government.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
          {allMembers.map((m, i) => (
            <PosterCard key={m.id} member={m} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
