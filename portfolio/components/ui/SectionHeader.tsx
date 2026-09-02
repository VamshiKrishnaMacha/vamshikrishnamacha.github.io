"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface SectionHeaderProps {
  label: string;
  heading: ReactNode;
  sub?: string;
}

export function SectionHeader({ label, heading, sub }: SectionHeaderProps) {
  return (
    <div className="mb-12">
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
        className="text-[#2997FF] text-xs font-semibold tracking-[0.14em] uppercase font-mono mb-3"
      >
        // {label}
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6, delay: 0.05, ease: [0.32, 0.72, 0, 1] }}
        className="text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#F5F5F7] mb-4"
      >
        {heading}
      </motion.h2>
      {sub && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.32, 0.72, 0, 1] }}
          className="text-lg text-[rgba(245,245,247,0.6)] max-w-xl leading-relaxed"
        >
          {sub}
        </motion.p>
      )}
    </div>
  );
}
