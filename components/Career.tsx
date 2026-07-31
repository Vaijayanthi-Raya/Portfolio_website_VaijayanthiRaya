"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { experience } from "@/lib/data";

export default function Career() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 78%", "end 32%"],
  });

  const lineProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    mass: 0.35,
  });

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="section pt-20 pb-20 md:pt-24 md:pb-28"
    >
      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.55 }}
        className="mb-12 text-3xl font-extrabold tracking-tight md:mb-16 md:text-5xl"
      >
        My <span className="text-shimmer">Career</span>
      </motion.h2>

      {/* Desktop: one continuous timeline shared by every experience row */}
      <div
        className="relative hidden grid-cols-[minmax(230px,0.9fr)_56px_minmax(0,1.55fr)] gap-x-8 md:grid"
        style={{ gridTemplateRows: `repeat(${experience.length}, minmax(190px, auto))` }}
      >
        {/* Persistent timeline column */}
        <div
          className="relative col-start-2 row-start-1 flex justify-center"
          style={{ gridRowEnd: experience.length + 1 }}
          aria-hidden="true"
        >
          <div className="absolute bottom-8 top-3 w-px bg-teal/20" />
          <motion.div
            className="absolute bottom-8 top-3 w-px origin-top bg-teal shadow-[0_0_18px_rgba(79,216,196,0.42)]"
            style={{ scaleY: lineProgress }}
          />
        </div>

        {experience.map((item, index) => (
          <div key={`${item.company}-${item.duration}`} className="contents group">
            <motion.div
              initial={{ opacity: 0, x: -34 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-90px" }}
              transition={{ duration: 0.6, delay: index * 0.06 }}
              className="col-start-1 py-7 pr-3 transition-opacity duration-300 group-hover:opacity-100"
              style={{ gridRow: index + 1 }}
            >
              <h3 className="text-2xl font-extrabold leading-[1.05] tracking-tight">
                {item.role}
              </h3>
              <p className="mt-2 text-sm text-teal">{item.company}</p>
              <p className="mt-2 font-mono text-xs tracking-wide text-dim">
                {item.duration}
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                {item.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="whitespace-nowrap rounded-full border border-teal/25 bg-teal/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-teal"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Dot only; the line is rendered once above */}
            <div
              className="relative z-10 col-start-2 flex justify-center py-7"
              style={{ gridRow: index + 1 }}
              aria-hidden="true"
            >
              <motion.span
                initial={{ scale: 0.55, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                whileHover={{ scale: 1.45 }}
                viewport={{ once: true, margin: "-90px" }}
                transition={{ duration: 0.35, delay: index * 0.07 }}
                className="mt-1 h-3.5 w-3.5 rounded-full border border-teal/70 bg-teal shadow-[0_0_22px_rgba(79,216,196,0.95)]"
              />
            </div>

            <motion.div
              initial={{ opacity: 0, x: 34 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-90px" }}
              transition={{ duration: 0.6, delay: 0.08 + index * 0.06 }}
              className="col-start-3 py-7"
              style={{ gridRow: index + 1 }}
            >
              <ul className="max-w-2xl space-y-2.5">
                {item.points.map((point) => (
                  <li
                    key={point}
                    className="flex gap-2.5 text-[14.5px] leading-6 text-dim transition-colors duration-300 group-hover:text-white/75"
                  >
                    <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-teal/60" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        ))}
      </div>

      {/* Mobile: the same continuous-line concept in a single-column layout */}
      <div className="relative md:hidden">
        <div className="absolute bottom-5 left-[5px] top-3 w-px bg-teal/20" aria-hidden="true" />
        <motion.div
          className="absolute bottom-5 left-[5px] top-3 w-px origin-top bg-teal shadow-[0_0_16px_rgba(79,216,196,0.38)]"
          style={{ scaleY: lineProgress }}
          aria-hidden="true"
        />

        <div className="space-y-4">
          {experience.map((item, index) => (
            <motion.article
              key={`${item.company}-${item.duration}-mobile`}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-70px" }}
              transition={{ duration: 0.55, delay: index * 0.05 }}
              className="relative grid grid-cols-[20px_minmax(0,1fr)] gap-x-5 pb-10"
            >
              <div className="relative z-10 flex justify-center pt-2" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-teal shadow-[0_0_16px_rgba(79,216,196,0.85)]" />
              </div>

              <div>
                <h3 className="text-xl font-extrabold leading-tight tracking-tight">
                  {item.role}
                </h3>
                <p className="mt-2 text-sm text-teal">{item.company}</p>
                <p className="mt-2 font-mono text-xs tracking-wide text-dim">
                  {item.duration}
                </p>

                <div className="mt-3 flex flex-wrap gap-2">
                  {item.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="whitespace-nowrap rounded-full border border-teal/25 bg-teal/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-teal"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                <ul className="mt-5 space-y-2.5">
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-2.5 text-[14px] leading-6 text-dim">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-teal/60" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
