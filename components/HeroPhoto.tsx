"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

export default function HeroPhoto() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const scrollRotate = useTransform(scrollYProgress, [0, 1], [0, -6]);
  const scrollScale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const scrollOpacity = useTransform(scrollYProgress, [0, 0.8, 1], [1, 1, 0.35]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const tiltX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), {
    stiffness: 150,
    damping: 18,
  });
  const tiltY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7, 7]), {
    stiffness: 150,
    damping: 18,
  });

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((event.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div ref={sectionRef} className="mx-auto w-[min(72vw,320px)] md:w-[300px] xl:ml-auto xl:mr-0 xl:w-[310px] 2xl:w-[340px]">
      <motion.div style={{ y: parallaxY, rotate: scrollRotate, scale: scrollScale, opacity: scrollOpacity }}>
        <motion.div
          animate={{ y: [0, -9, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          style={{ perspective: 900 }}
        >
          <motion.div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ rotateX: tiltX, rotateY: tiltY, transformStyle: "preserve-3d" }}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            whileHover={{ scale: 1.018 }}
            className="group relative"
          >
            <div className="absolute -inset-5 -z-10 rounded-[2rem] bg-gradient-to-br from-teal/10 via-transparent to-purple/10 blur-2xl" />
            <Image
              src="/headshot.png"
              alt="Vaijayanthi Raya"
              width={440}
              height={550}
              priority
              className="aspect-[4/5] w-full rounded-2xl border border-line object-cover shadow-2xl shadow-black/40"
            />
            <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-teal/0 transition-all duration-300 group-hover:ring-teal/40" />
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
