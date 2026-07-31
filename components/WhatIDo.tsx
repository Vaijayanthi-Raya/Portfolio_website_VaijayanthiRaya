"use client";


import { motion } from "framer-motion";
import { proficiency } from "@/lib/data";


const levelStyle: Record<string, string> = {
  Expert: "border-teal/40 text-teal",
  Advanced: "border-purple/40 text-purple",
  Proficient: "border-line text-dim",
};

export default function WhatIDo() {
  return (
    <section id="whatido" className="section py-20 md:py-28">
      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[430px_minmax(0,1fr)] lg:gap-16 xl:gap-20">
        <div className="lg:sticky lg:top-28">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="font-extrabold text-4xl leading-[1.05] tracking-tight md:text-6xl"
          >
            What I <span className="text-shimmer">Do</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="mt-5 max-w-md text-sm leading-relaxed text-dim md:text-base"
          >
            I build the systems behind trusted analytics—from source ingestion and distributed processing to
            cloud warehousing, governance, monitoring, and business-ready data products.
          </motion.p>

        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
          {proficiency.map((group, gi) => (
            <motion.div
              key={group.group}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: gi * 0.05 }}
              className="rounded-2xl border border-line bg-card/25 p-5"
            >
              <h4 className="mb-4 font-mono text-xs uppercase tracking-wider text-teal">
                {group.group}
              </h4>
              <div>
                {group.items.map((item, i) => (
                  <motion.div
                    key={item.skill}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.35, delay: i * 0.04 }}
                    className="flex flex-col gap-2 border-b border-line py-3 last:border-b-0"
                  >
                    <span className="text-[13.5px] leading-snug text-text">{item.skill}</span>
                    <span
                      className={`self-start rounded border px-2 py-0.5 font-mono text-[10px] tracking-wider ${
                        levelStyle[item.level] ?? levelStyle.Proficient
                      }`}
                    >
                      {item.level.toUpperCase()}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
