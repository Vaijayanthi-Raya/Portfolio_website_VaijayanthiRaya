"use client";

import { motion } from "framer-motion";
import HeroPhoto from "./HeroPhoto";

const words = ["Hello,", "I'm"];

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.1 },
  },
};

const wordVariant = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

const heroHighlights = [
  { value: "5 years", label: "Production data platforms" },
  { value: "Batch + Real time", label: "Enterprise-scale pipelines" },
  { value: "AI-assisted", label: "Faster, smarter delivery" },
];

export default function Landing() {
  return (
    <section
      id="hero"
      className="flex min-h-screen items-center overflow-hidden pb-16 pt-28 md:pb-20 md:pt-32"
    >
      <div className="section w-full">
        <div className="mx-auto grid max-w-[1380px] grid-cols-1 items-center gap-12 xl:grid-cols-[minmax(0,1fr)_310px] xl:gap-14 2xl:grid-cols-[minmax(0,1fr)_340px] 2xl:gap-16">
          {/* All text stays in one continuous column so the summary can spread toward the photo. */}
          <div className="order-2 min-w-0 text-center md:text-left xl:order-1">
            <motion.h1
              variants={container}
              initial="hidden"
              animate="show"
              className="font-extrabold text-4xl leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.55rem] xl:text-[3.8rem] 2xl:text-[4rem]"
            >
              <span className="inline">
                {words.map((word) => (
                  <motion.span
                    key={word}
                    variants={wordVariant}
                    className="mr-[0.28em] inline-block"
                  >
                    {word}
                  </motion.span>
                ))}
              </span>
              <motion.span variants={wordVariant} className="text-shimmer inline-block">
                Vaijayanthi Raya
              </motion.span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.52 }}
              className="mt-7 text-lg font-medium text-teal md:text-xl"
            >
              Data Engineer | Distributed Systems &amp; Data Architecture | Python, SQL, Spark, Kafka
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.66 }}
              className="mx-auto mt-9 w-full max-w-none text-base leading-[1.8] text-dim md:mx-0 md:text-[1.08rem] xl:pr-2 2xl:text-[1.12rem]"
            >
              As a Data Engineer with nearly five years of experience, I design cloud-native data platforms
              that transform fragmented enterprise data into dependable pipelines, governed datasets, and
              trusted analytics. I also use AI-assisted engineering to accelerate development, strengthen
              validation, and solve complex data problems more efficiently.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.8 }}
              className="mt-10 grid w-full grid-cols-1 gap-4 text-left sm:grid-cols-3 sm:gap-5"
            >
              {heroHighlights.map((item) => (
                <div
                  key={item.value}
                  className="rounded-xl border border-line bg-card/35 px-4 py-4"
                >
                  <p className="mb-1 text-base font-semibold text-text">{item.value}</p>
                  <p className="text-sm leading-relaxed text-dim">{item.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          <div className="order-1 justify-self-center xl:order-2 xl:justify-self-end">
            <HeroPhoto />
          </div>
        </div>
      </div>
    </section>
  );
}
