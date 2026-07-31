"use client";

import { motion } from "framer-motion";
import { contact } from "@/lib/data";

export default function Contact() {
  return (
    <section id="contact" className="section pt-24 md:pt-32 pb-16 md:pb-20">
      <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr] gap-10 md:gap-8 items-end text-center md:text-left">
        <div>
          <h2 className="font-extrabold text-3xl md:text-4xl tracking-tight leading-tight mb-4">
            Let&apos;s build something reliable.
          </h2>
          <motion.a
            href={`mailto:${contact.email}`}
            whileHover={{ color: "#6be4d3" }}
            className="text-teal text-base md:text-lg font-medium"
          >
            {contact.email}
          </motion.a>
        </div>

        <div className="md:text-right">
          <div className="flex flex-col items-center md:items-end gap-2 mb-6">
            <motion.a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ color: "#4FD8C4" }}
              className="text-[14px] font-medium"
            >
              LinkedIn ↗
            </motion.a>
            <motion.a
              href={contact.github}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ color: "#4FD8C4" }}
              className="text-[14px] font-medium"
            >
              GitHub ↗
            </motion.a>
          </div>
          <p className="text-dim text-[13px]">Designed and built by Vaijayanthi Raya</p>
          <p className="text-faint text-[11.5px] mt-1">© {new Date().getFullYear()}</p>
        </div>
      </div>
    </section>
  );
}
