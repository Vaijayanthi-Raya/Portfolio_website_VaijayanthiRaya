"use client";

import { FileText } from "lucide-react";
import { motion } from "framer-motion";

export default function ResumeButton() {
  return (
    <div className="fixed bottom-7 right-8 z-[100] hidden sm:block">
      <motion.a
        href="/resume.pdf"
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ backgroundColor: "#4FD8C4", color: "#0B0F14" }}
        className="flex items-center gap-2 px-3.5 py-2 rounded-full font-mono text-[11px] tracking-widest text-text"
      >
        RESUME
        <FileText size={15} />
      </motion.a>
    </div>
  );
}
