"use client";

import { motion } from "framer-motion";

export default function HoverLinks({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <motion.a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      aria-label={label}
      whileHover={{ backgroundColor: "#4FD8C4", color: "#0B0F14" }}
      className="flex items-center justify-center w-11 h-11 rounded-full text-text"
    >
      {children}
    </motion.a>
  );
}
