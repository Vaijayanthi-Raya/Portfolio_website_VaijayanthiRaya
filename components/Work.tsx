"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { projects } from "@/lib/data";

export default function Work() {
  return (
    <section id="projects" className="section pt-20 md:pt-24 pb-20 md:pb-28">
      <div className="text-center mb-14">
        <h2 className="font-extrabold text-3xl md:text-5xl tracking-tight">
          Featured <span className="text-shimmer">Projects</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {projects.map((project) => (
          <motion.div
            key={project.title}
            whileHover={{ y: -4, borderColor: "#4FD8C4" }}
            className="bg-card border border-line rounded-xl p-7"
          >
            <h3 className="font-bold text-lg mb-2">{project.title}</h3>
            <p className="font-mono text-[10.5px] text-purple tracking-wider uppercase mb-4 pb-3.5 border-b border-line">
              {project.category}
            </p>

            <h5 className="font-mono text-[11px] text-teal tracking-wider uppercase mt-3.5 mb-1.5">
              Challenge
            </h5>
            <p className="text-[13.5px] text-dim">{project.challenge}</p>

            <h5 className="font-mono text-[11px] text-teal tracking-wider uppercase mt-3.5 mb-1.5">
              Solution
            </h5>
            <p className="text-[13.5px] text-dim">{project.solution}</p>

            <h5 className="font-mono text-[11px] text-teal tracking-wider uppercase mt-3.5 mb-1.5">
              Impact
            </h5>
            <ul>
              {project.impact.map((line) => (
                <li key={line} className="flex items-start gap-2 text-[13.5px] text-dim mb-1">
                  <Check size={13} className="text-teal mt-0.5 shrink-0" />
                  {line}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
