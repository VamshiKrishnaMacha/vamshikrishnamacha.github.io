"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  glow?: "blue" | "purple" | "green" | "orange" | "none";
}

const glowMap = {
  blue:   "hover:shadow-[0_0_40px_-10px_rgba(41,151,255,0.35)] hover:border-[rgba(41,151,255,0.25)]",
  purple: "hover:shadow-[0_0_40px_-10px_rgba(191,90,242,0.35)] hover:border-[rgba(191,90,242,0.25)]",
  green:  "hover:shadow-[0_0_40px_-10px_rgba(48,209,88,0.35)]  hover:border-[rgba(48,209,88,0.25)]",
  orange: "hover:shadow-[0_0_40px_-10px_rgba(255,159,10,0.35)] hover:border-[rgba(255,159,10,0.25)]",
  none:   "",
};

export function GlassCard({
  children,
  className = "",
  hover = true,
  glow = "blue",
}: GlassCardProps) {
  return (
    <motion.div
      whileHover={hover ? { y: -4, scale: 1.005 } : undefined}
      transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
      className={`
        glass rounded-2xl
        border border-white/[0.08]
        transition-all duration-300
        ${hover ? glowMap[glow] : ""}
        ${className}
      `}
    >
      {/* Subtle inner highlight */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/[0.04] to-transparent pointer-events-none" />
      {children}
    </motion.div>
  );
}
