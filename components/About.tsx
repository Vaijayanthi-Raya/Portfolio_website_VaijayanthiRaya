"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { about } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="section pt-20 md:pt-28 pb-20 md:pb-24">
      <div className="grid grid-cols-1 md:grid-cols-[300px_1fr] gap-10 md:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="mx-auto w-48 md:w-full"
        >
          <Image
            src="/headshot.png"
            alt="Vaijayanthi Raya"
            width={440}
            height={550}
            className="w-full aspect-[4/5] object-cover rounded-2xl border border-line"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <h2 className="font-extrabold text-4xl md:text-6xl tracking-tight leading-[1.05] mb-6">
            About <span className="text-shimmer">Me</span>
          </h2>
          <p className="mb-8 text-base leading-[1.8] text-dim md:text-[1.08rem]">
            {about.paragraph}
          </p>
          <ul className="space-y-2">
            {about.highlights.map((line) => (
              <li key={line} className="flex gap-2.5 text-[14px] text-dim">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-teal/60" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
